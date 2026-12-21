import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <title>::Amrrut Medical Assistance</title>
        <meta name="description" content="Amrrut Medical Assistance" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="@/public/images/favicon/favicon.png" />
        <link rel="apple-touch-icon" type="image/png" href="@/public/images/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" href="@/public/images/favicon/favicon-16.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
