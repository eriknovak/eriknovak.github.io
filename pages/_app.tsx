import type { AppProps } from "next/app";

import Header from "../components/Header";
import Footer from "../components/Footer";

// Initialize i18n
import "../utils/i18n";

import "../styles/globals.scss";
import "../styles/index.scss";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="site-shell">
      <div className="site-top-accent" data-print-hide="true" />
      <div className="site-backdrop" aria-hidden="true" data-print-hide="true" />
      <div className="site-content">
        <Header />
        <main className="pb-20">
          <Component {...pageProps} />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default MyApp;
