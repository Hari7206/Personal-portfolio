"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useLenis() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);


    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });


    window.__lenis = lenis;
    lenis.scrollTo(0, { immediate: true });


    lenis.on("scroll", ScrollTrigger.update);


    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);


    gsap.ticker.lagSmoothing(0);


    ScrollTrigger.refresh();


    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      window.__lenis = null;
      window.history.scrollRestoration = "auto";
    };
  }, []);
}