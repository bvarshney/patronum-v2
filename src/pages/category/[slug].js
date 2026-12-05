import { useState } from 'react';
import { getAllCategories, getCategoryBySlug } from '@/lib/categories';
import { getPostsByCategoryId } from '@/lib/posts';
import CategoryList from '@/components/PageComponents/BlogPage/CategoryList';
import CategoryPosts from '@/components/PageComponents/BlogPage/CategoryPosts';
import MetaData from '@/components/PageLayout/MetaData';
import Search from '@/components/Search';
import BreadcrumbComponent from '@/components/PageLayout/BreadCrumb';
import Layout from '@/components/Layout';

const Category = ({ category, posts, categories }) => {
  const [activeCategory, setActiveCategory] = useState(`${category.name}`);

  return (
    <>
      <MetaData
        title={`${category.name} Archive - Patronum`}
        description={"Get all the information that can help you with effective & efficient management of your Google Workspace (GSuite). Download our resources and participate in webinars to know more."}
        url={`category/${category.slug}`}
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
                      {category.name}
                    </span>
                    <br />
                    <span>
                      Blogs
                    </span>
                  </h1>
                  <div className='mt-[6vw] mb-[3vw]'>
                    <BreadcrumbComponent
                      middleLinkName={"Blog"}
                      middleLink={"blog"}
                    />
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
                <CategoryPosts posts={posts} />
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  );
}

export default Category;

export async function getStaticPaths() {
  try {
    const { categories } = await getAllCategories();

    const paths = categories.map((category) => ({
      params: {
        slug: category.slug,
      },
    }));

    return {
      paths,
      fallback: 'blocking',
    };
  } catch (error) {
    // Categories are generated on first request instead (fallback: 'blocking')
    console.error('[category] getStaticPaths failed, falling back to empty paths:', error.message);
    return {
      paths: [],
      fallback: 'blocking',
    };
  }
}

export async function getStaticProps({ params = {} } = {}) {
  const slug = params?.slug;
  const maxRetries = 3;
  let lastError;

  // Retry WordPress fetches so a slow API response doesn't fail the build / ISR
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const { category } = await getCategoryBySlug(slug);

      if (!category) {
        return {
          props: {},
          notFound: true,
        };
      }

      const { posts } = await getPostsByCategoryId({
        categoryId: category.databaseId,
        queryIncludes: 'archive',
      });

      const categories = await getAllCategories();

      return {
        props: {
          category,
          posts,
          categories,
        },
        revalidate: 500,
      };
    } catch (error) {
      lastError = error;
      console.error(`[category] Attempt ${attempt}/${maxRetries} failed for ${slug}:`, error.message);

      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt)); // 1s, 2s
      }
    }
  }

  // During ISR at runtime, throwing keeps serving the last good page
  if (process.env.NEXT_PHASE !== 'phase-production-build') {
    throw lastError;
  }

  // During build, skip the page; with fallback: 'blocking' it is generated on a later request
  console.error(`[category] All ${maxRetries} attempts failed for ${slug}, skipping at build:`, lastError?.message);

  return {
    notFound: true,
    revalidate: 60,
  };
}
