import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import heroArtwork from "../assets/generated/hero1.webp";

export default function PixelScene() {
  const sceneRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(".hero-mote", {
        x: "random(-22, 22)",
        y: "random(-28, 18)",
        opacity: "random(0.18, 0.82)",
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.24,
      });
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="hero-artwork" ref={sceneRef} aria-hidden="true">
      <img className="hero-artwork__image" src={heroArtwork} alt="" />
      <img className="hero-artwork__detail-pass" src={heroArtwork} alt="" />
      <div className="hero-artwork__mist-pass" />
      <div className="hero-artwork__tone-pass" />
      <div className="hero-artwork__veil" />
      {Array.from({ length: 12 }).map((_, index) => (
        <i key={index} className={`hero-mote hero-mote--${index + 1}`} />
      ))}
    </div>
  );
}
