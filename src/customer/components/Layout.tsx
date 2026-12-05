import { Link, Outlet } from "react-router";

/** Site header + footer around every customer page. */
export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header className="border-b border-stone-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
          <Link to="/" className="font-display text-xl text-ink">
            Yours Truly Beauty Salon
          </Link>
        </div>
      </header>
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-600">
        © {new Date().getFullYear()} Yours Truly Beauty Salon
      </footer>
    </div>
  );
}
