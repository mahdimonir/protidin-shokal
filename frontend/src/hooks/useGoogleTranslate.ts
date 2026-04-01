"use client";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

export function useGoogleTranslate() {
  const [translated, setTranslated] = useState(false);

  useEffect(() => {
    // ── 1. Detect current state ──────────────────────────────────────────
    setTranslated(document.cookie.includes("googtrans=/bn/en"));

    // ── 2. Hidden anchor div Google needs ────────────────────────────────
    if (!document.getElementById("google_translate_element")) {
      const div = document.createElement("div");
      div.id = "google_translate_element";
      div.style.cssText =
        "position:fixed!important;top:-9999px!important;left:-9999px!important;" +
        "width:0!important;height:0!important;overflow:hidden!important;" +
        "pointer-events:none!important;opacity:0!important;";
      document.body.appendChild(div);
    }

    // ── 3. Init callback ─────────────────────────────────────────────────
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: "bn", includedLanguages: "en", autoDisplay: false },
        "google_translate_element"
      );
    };

    // ── 4. Load script once ───────────────────────────────────────────────
    if (!document.getElementById("gt-script")) {
      const s = document.createElement("script");
      s.id = "gt-script";
      s.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }

    // ── 5. THE REAL KILLER: setInterval nukes Google's UI every 50ms ─────
    // CSS and MutationObserver both lose because Google re-injects with
    // inline styles AFTER the observer fires. An interval beats it by
    // continuously removing the elements faster than Google can re-add them.
    const nuke = () => {
      // A. Remove banner iframe from DOM entirely
      document
        .querySelectorAll<HTMLElement>(
          "iframe.goog-te-banner-frame, .goog-te-banner-frame, " +
          "#goog-gt-tt, .goog-te-balloon-frame, " +
          ".goog-tooltip, .goog-te-ftab-float, " +
          ".goog-te-spinner, .goog-te-menu-frame"
        )
        .forEach((el) => el.remove());

      // B. Unwrap .goog-text-highlight spans (the hover yellow selection)
      document
        .querySelectorAll<HTMLElement>(".goog-text-highlight")
        .forEach((el) => {
          const parent = el.parentNode;
          if (!parent) return;
          while (el.firstChild) parent.insertBefore(el.firstChild, el);
          parent.removeChild(el);
        });

      // C. Force body back to normal — Google sets body.style.top = "40px"
      if (document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "";
        document.body.style.position = "";
        document.body.style.marginTop = "";
      }

      // D. Kill Google's injected <style> that forces body margin
      document
        .querySelectorAll<HTMLStyleElement>("style")
        .forEach((styleEl) => {
          if (styleEl.textContent?.includes("body{top:")) {
            styleEl.remove();
          }
        });
    };

    // Run immediately
    nuke();

    // Then run every 50ms — aggressive but lightweight (just DOM queries)
    const interval = setInterval(nuke, 50);

    // Also use MutationObserver as a secondary layer
    const observer = new MutationObserver(nuke);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);

  // ── Toggle function ────────────────────────────────────────────────────
  const toggleLanguage = () => {
    const host = window.location.hostname;
    const expired = "expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

    if (translated) {
      document.cookie = `googtrans=; ${expired}`;
      document.cookie = `googtrans=; ${expired}; domain=${host}`;
      document.cookie = `googtrans=; ${expired}; domain=.${host}`;
      setTranslated(false);
      window.location.reload();
    } else {
      document.cookie = "googtrans=/bn/en; path=/";
      document.cookie = `googtrans=/bn/en; path=/; domain=${host}`;
      setTranslated(true);
      window.location.reload();
    }
  };

  return { translated, toggleLanguage };
}
