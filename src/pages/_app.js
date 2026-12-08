import '@/styles/fonts.css';
import '@/styles/globals.css'
import { DefaultSeo } from 'next-seo';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from "@vercel/analytics/react"
import { ReactLenis, useLenis } from 'lenis/react';
import { useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Head from 'next/head';
import { GoogleTagManager } from '@next/third-parties/google'
import dynamic from 'next/dynamic';
import nextSeoConfig from '../../next-seo.config';
import { SearchProvider } from '@/hooks/use-search';
import { ModalProvider } from '@/components/Modals/ModalContext';

const Crispchat = dynamic(() => import("@/components/Crispchat"), { ssr: false });
const Cookie = dynamic(() => import("@/components/Cookie"), { ssr: false });

// Lives inside <ReactLenis> so it can reset Lenis' own scroll position.
// window.scrollTo alone is not enough: Lenis keeps animating towards its
// previous target, which left new pages opened mid-scroll.
function PageTransition({ Component, pageProps, router }) {
  const lenis = useLenis();

  const scrollToTop = useCallback(() => {
    // Keep in-page anchor links (e.g. /page#section) working
    if (window.location.hash) return;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);
  }, [lenis]);

  useEffect(() => {
    router.events.on('routeChangeComplete', scrollToTop);
    return () => {
      router.events.off('routeChangeComplete', scrollToTop);
    };
  }, [router, scrollToTop]);

  return (
    // mode="wait" mounts the new page only after the old one has exited,
    // so reset the scroll again once that has happened
    <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
      <Component {...pageProps} key={router.route} />
    </AnimatePresence>
  );
}

export default function App({ Component, pageProps, router }) {

  return (
    <>
      <DefaultSeo {...nextSeoConfig} />

      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://www.patronum.io/#organization",
                "name": "Patronum",
                "url": "https://www.patronum.io",
                "logo": "https://www.patronum.io/Patronum-logo.jpg",
                "sameAs": [
                  "https://www.instagram.com/patronum.io/",
                  "https://www.linkedin.com/company/wearepatronum/",
                  "https://www.facebook.com/patronum.io",
                  "https://twitter.com/Patronum_io",
                  "https://www.youtube.com/@wearepatronum"
                ]
              },
            ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://www.patronum.io/#website",
                "name": "Patronum",
                "url": "https://www.patronum.io",
                "publisher": [
                  {
                    "@id": "https://www.patronum.io/#organization"
                  }
                ],
                "inLanguage": "en-US",
              },
            ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@type": "ImageObject",
                "@id": "https://www.patronum.io/assets/seo/homepage.jpg",
                "url": "https://www.patronum.io/assets/seo/homepage.jpg",
                "width": "1295",
                "height": "594",
                "inLanguage": "en-US"
              },
            ),
          }}
        />

        {/* <script
          defer
          dangerouslySetInnerHTML={{
            __html: `!function () {
        var reb2b = window.reb2b = window.reb2b || [];
        if (reb2b.invoked) return;
        reb2b.invoked = true;
        reb2b.methods = ["identify", "collect"];
        reb2b.factory = function (method) {
          return function () {
            var args = Array.prototype.slice.call(arguments);
            args.unshift(method);
            reb2b.push(args);
            return reb2b;
          };
        };
        for (var i = 0; i < reb2b.methods.length; i++) {
          var key = reb2b.methods[i];
          reb2b[key] = reb2b.factory(key);
        }
        reb2b.load = function (key) {
          var script = document.createElement("script");
          script.type = "text/javascript";
          script.async = true;
          script.src = "https://s3-us-west-2.amazonaws.com/b2bjsstore/b/" + key + "/7N850HQ11KN1.js.gz";
          var first = document.getElementsByTagName("script")[0];
          first.parentNode.insertBefore(script, first);
        };
        reb2b.SNIPPET_VERSION = "1.0.1";
        reb2b.load("7N850HQ11KN1");
      }();`,
          }}
        /> */}
      </Head>

      <Cookie />
      <Crispchat />
      <SearchProvider>
        <ModalProvider>
          <ReactLenis root options={{ lerp: 0.08 }}>
            <PageTransition Component={Component} pageProps={pageProps} router={router} />
          </ReactLenis>
        </ModalProvider>

      </SearchProvider>

      {/* Google Tag Manager */}
      <GoogleTagManager gtmId="GTM-MDWM3Z7J" />

      {/* Vercel Speed Insights */}
      <SpeedInsights
        strategy="afterInteractive"
      />
      
      {/* Vercel Analytics */}
      <Analytics
        strategy="afterInteractive"
      />

    </>
  );
}
