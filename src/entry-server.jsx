import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";

export function render(url) {
  // Give React a document head so it can hoist metadata and resource hints.
  const documentHtml = renderToString(
    <html>
      <head />
      <body>
        <StrictMode>
          <HelmetProvider>
            <StaticRouter location={url}>
              <App />
            </StaticRouter>
          </HelmetProvider>
        </StrictMode>
      </body>
    </html>,
  );

  const headEnd = documentHtml.indexOf("</head>");
  const bodyStart = documentHtml.indexOf("<body>", headEnd);
  return {
    headTags: documentHtml.slice(documentHtml.indexOf("<head>") + "<head>".length, headEnd),
    appHtml: documentHtml.slice(bodyStart + "<body>".length, -"</body></html>".length),
  };
}
