import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { Provider } from "react-redux";
import { store } from "@/src/redux/store";
// Global CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "@/src/styles/globals.css";
// GSAP
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { SplitText } from "gsap/dist/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const FADE_UP_SELECTOR = ".contentAnim, .bannerAnim, .whoAnim, .clinicalAnim";

function setupTitleAnims() {
  const splits = [];

  document.querySelectorAll(".titleAnim").forEach((target) => {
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

    splits.push(splitElement);
  });

  return splits;
}

function setupFadeUpAnims() {
  const groups = new Map();

  document.querySelectorAll(FADE_UP_SELECTOR).forEach((element) => {
    const trigger = element.closest("section") || element;
    if (!groups.has(trigger)) groups.set(trigger, []);
    groups.get(trigger).push(element);
  });

  groups.forEach((elements, trigger) => {
    gsap.from(elements, {
      y: 60,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger,
        start: "top 75%",
        toggleActions: "play none none none",
      },
    });
  });
}

function setupBannerAnims() {
  const items = document.querySelectorAll(".bannerContent");
  if (!items.length) return;

  gsap.from(items, {
    y: 60,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "power3.out",
  });
}

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  useEffect(() => {
    let splits = [];

    const ctx = gsap.context(() => {
      splits = setupTitleAnims();
      setupFadeUpAnims();
      setupBannerAnims();
    });

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
      splits.forEach((split) => split.revert());
    };
  }, [router.asPath]);

  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  );
}
