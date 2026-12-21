import { getPaginatedPosts } from '@/lib/posts';
import { getAllPosts, getPagesCount, splitFeaturedPost } from '@/lib/posts';
import Pagination from '@/components/PageComponents/BlogPage/Pagination';
import PostCard from '@/components/PageComponents/BlogPage/PostCard';
import { getCategories } from '@/lib/categories';
import CategoryList from '@/components/PageComponents/BlogPage/CategoryList';
import { useState } from 'react';
import MetaData from '@/components/PageLayout/MetaData';
import Search from '@/components/Search';
import BreadcrumbComponent from '@/components/PageLayout/BreadCrumb';
import Layout from '@/components/Layout';

export default function Blog({ posts, pagination, categories }) {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <>
      <MetaData
        title={"Learn more about Google Workspace (G Suite) Management"}
        description={"Get all the information that can help you with effective & efficient management of your Google Workspace (GSuite). Download our resources and participate in webinars to know more."}
        url={`blog/page/${pagination?.currentPage}`}
        img={"blog.jpg"}
        date_published={"2020-12-21T12:00"}
        date_modified={"2024-04-04T12:00"}
        keywords={"Patronum,Google Workspace Manager"}
      />
      <Layout>
        <main>
          <section id="">
            <div className="container">
              <div className="content-2">
                <div className='section-head'>
                  <h1 className='title-4xl text-anim'>
                    <span>
                      Blog Page {pagination?.currentPage}
                    </span>
                  </h1>
                  <div className='mt-[6vw] mb-[3vw]'>
                    <BreadcrumbComponent />
                  </div>

                  <span className='h-[1px] block w-full bg-head'></span>
                </div>

                <div className="flex flex-col gap-[2vw] relative w-full mb-[5vw] ">
                  <div className="2xl:w-[112%] 2xl:ml-[-6%] gap-y-[2vw] lg:w-[90%] lg:ml-[-2.5%] ml-0 w-full flex justify-between flex-wrap">
                    <CategoryList
                      categories={categories}
                      activeCategory={activeCategory}
                      setActiveCategory={setActiveCategory}
                    />
                  </div>
                  <div className="lg:absolute right-0  ">
                    <Search />
                  </div>
                </div>

                <div className='blog-main-container'>
                  {posts.map((post) => {
                    return (
                      <PostCard key={post.slug} post={post} />
                    );
                  })}
                </div>

                {pagination && (
                  <Pagination
                    addCanonical={false}
                    currentPage={pagination?.currentPage}
                    pagesCount={pagination?.pagesCount}
                    basePath={pagination?.basePath}
                  />
                )}
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  );
}

export async function getStaticProps({ params = {} } = {}) {
  try {
    const { posts, pagination } = await getPaginatedPosts({
      currentPage: params?.page,
      queryIncludes: 'archive',
    });

    const categories = await getCategories();

    if (!pagination.currentPage) {
      return { props: {}, notFound: true };
    }

    return {
      props: {
        posts,
        categories,
        pagination: { ...pagination, basePath: '/blog' },
      },
      revalidate: 500,
    };
  } catch (e) {
    console.error('[blog/page] getStaticProps failed, returning empty props for ISR recovery:', e.message);
    return {
      props: { posts: [], categories: [], pagination: { currentPage: params?.page || 1, pagesCount: 1, basePath: '/blog' } },
      revalidate: 60,
    };
  }
}

export async function getStaticPaths() {
  try {
    const { posts: allPosts } = await getAllPosts({ queryIncludes: 'index' });
    // Count pages without the featured post, matching getPaginatedPosts.
    const { posts } = splitFeaturedPost(allPosts);
    const pagesCount = await getPagesCount(posts);
    const paths = [...new Array(pagesCount)].map((_, i) => ({ params: { page: String(i + 1) } }));
    return { paths, fallback: 'blocking' };
  } catch (e) {
    console.error('[blog/page] getStaticPaths failed, falling back to empty paths:', e.message);
    return { paths: [], fallback: 'blocking' };
  }
}
