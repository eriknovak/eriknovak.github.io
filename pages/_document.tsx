import { Html, Head, Main, NextScript } from "next/document";

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("theme-preference")==="dark"){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
