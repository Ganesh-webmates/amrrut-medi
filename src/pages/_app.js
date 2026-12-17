import React, { useEffect } from "react";
// Global CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "@/src/styles/globals.css";
// GSAP
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { SplitText } from "gsap/dist/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function App({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  useEffect(() => {
    const cleanups = [];

    function setupSplits() {
      const targets = document.querySelectorAll(".titleAnim");

      targets.forEach((target) => {
        if (target.dataset.splitReady === "true") return;
        target.dataset.splitReady = "true";

        const splitElement = new SplitText(target, { type: "words,chars" });
        const chars = splitElement.chars;

        const tlSplitBurrowing = gsap.timeline({
          scrollTrigger: {
            trigger: target,
            start: "top 80%",
            end: "top 60%",
            scrub: 1,
          },
        });

        tlSplitBurrowing.from(chars, {
          duration: 0.5,
          opacity: 0.01,
          x: -15,
          y: 5,
          ease: "circ.out",
          stagger: 0.05,
        });

        cleanups.push(() => {
          tlSplitBurrowing.scrollTrigger?.kill();
          tlSplitBurrowing.kill();
          splitElement.revert();
          delete target.dataset.splitReady;
        });
      });
    }

    ScrollTrigger.addEventListener("refresh", setupSplits);
    setupSplits();
    cleanups.push(() =>
      ScrollTrigger.removeEventListener("refresh", setupSplits),
    );

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return <Component {...pageProps} />;
}
