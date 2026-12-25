import PublicNavbar from "./PublicNavbar";
import Footer from "./Footer";

/**
 * Shared layout shell for all public PlaceMate pages.
 */
function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fc] text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-teal-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PublicNavbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default PublicLayout;
