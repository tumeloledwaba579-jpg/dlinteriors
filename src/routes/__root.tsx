import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { useEffect } from "react";
import appCss from "../styles.css?url";
import { SiteDataContext, fetchSiteData, registerSiteRefresh } from "@/lib/site-content";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-5xl text-foreground">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for has moved or never existed.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full border border-foreground/80 px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-foreground hover:text-background transition-colors"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl">Something went wrong</h1>
        <p className="mt-3 text-sm text-muted-foreground">Please try again, or head back home.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full border border-foreground/80 px-5 py-2 text-xs uppercase tracking-[0.18em]"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full bg-foreground px-5 py-2 text-xs uppercase tracking-[0.18em] text-background"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Saved text, images and contact details are loaded before the page renders
  // so visitors never see the built-in defaults flash first.
  loader: () => fetchSiteData(),
  staleTime: 30_000,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "dl interiors — Residential Interior Design, Johannesburg & Pretoria" },
      {
        name: "description",
        content:
          "Full turnkey and consultation interior design across residential, corporate, hospitality and retail projects in South Africa.",
      },
      { name: "author", content: "dl interiors" },
      {
        property: "og:title",
        content: "dl interiors — Residential Interior Design, Johannesburg & Pretoria",
      },
      {
        property: "og:description",
        content:
          "Full turnkey and consultation interior design across residential, corporate, hospitality and retail projects in South Africa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "dl interiors" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "dl interiors — Residential Interior Design, Johannesburg & Pretoria",
      },
      {
        name: "twitter:description",
        content:
          "Full turnkey and consultation interior design across residential, corporate, hospitality and retail projects in South Africa.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/198d9ba3-8e9b-4db8-8802-f077861ea6fb/id-preview-61b9d617--f738dd01-a75a-4ea2-994a-4a03a529602f.lovable.app-1783505109219.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/198d9ba3-8e9b-4db8-8802-f077861ea6fb/id-preview-61b9d617--f738dd01-a75a-4ea2-994a-4a03a529602f.lovable.app-1783505109219.png",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Work+Sans:wght@300;400;500;600&display=swap",
      },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "dl interiors",
          description: "Residential interior design studio in Johannesburg and Pretoria.",
          areaServed: ["Johannesburg", "Pretoria", "South Africa"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Johannesburg",
            addressCountry: "ZA",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const siteData = Route.useLoaderData();
  const router = useRouter();
  useEffect(() => {
    registerSiteRefresh(() => void router.invalidate());
    return () => registerSiteRefresh(null);
  }, [router]);
  return (
    <QueryClientProvider client={queryClient}>
      <SiteDataContext.Provider value={siteData}>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </SiteDataContext.Provider>
    </QueryClientProvider>
  );
}
