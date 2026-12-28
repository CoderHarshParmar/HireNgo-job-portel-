import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const RIPPLE_SELECTOR = [
  "button",
  ".hn-ripple",
  ".hn-btn",
  ".details-btn",
  ".apply-btn",
  ".share-btn",
  ".ngo-profile-btn",
  ".about-hero-btn",
  ".about-cta-btn",
  ".faq-contact-btn",
  ".back-directory",
  ".hn-nav-cta",
].join(", ");

export function ClickRippleProvider() {
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const target = e.target.closest(RIPPLE_SELECTOR);
      if (!target || target.disabled) return;

      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const computedPos = window.getComputedStyle(target).position;
      if (computedPos === "static") {
        target.style.position = "relative";
      }
      target.style.overflow = "hidden";

      const wave = document.createElement("span");
      wave.className = "hn-ripple-wave";

      const size = Math.max(rect.width, rect.height) * 0.7;
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;

      target.appendChild(wave);
      window.setTimeout(() => wave.remove(), 650);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return null;
}

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
