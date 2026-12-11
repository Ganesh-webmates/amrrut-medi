import React, { useEffect } from "react";
import Head from "next/head";
// Global CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";
// GSAP
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  return <Component {...pageProps} />;
}
