"use client";

import { useSyncExternalStore } from "react";
import type { Language } from "@/data/content";
import { privacyNoticeKey, privacyStorageEvent } from "@/data/privacy";
import { assetPath } from "@/lib/asset-path";
import "./privacy-notice.css";

let dismissedWithoutStorage = false;

function isDismissed() {
  try {
    return localStorage.getItem(privacyNoticeKey) === "dismissed";
  } catch {
    return dismissedWithoutStorage;
  }
}

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === privacyNoticeKey || event.key === null) onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(privacyStorageEvent, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(privacyStorageEvent, onChange);
  };
}

// Render only after hydration, once the saved dismissal can be read.
function getServerSnapshot() {
  return true;
}

export function PrivacyNotice({ language }: { language: Language }) {
  const dismissed = useSyncExternalStore(
    subscribe,
    isDismissed,
    getServerSnapshot,
  );
  if (dismissed) return null;
  const nl = language === "nl";

  function dismiss() {
    try {
      localStorage.setItem(privacyNoticeKey, "dismissed");
    } catch {
      dismissedWithoutStorage = true;
    }
    window.dispatchEvent(new Event(privacyStorageEvent));
  }

  return (
    <aside className="privacy-notice" aria-labelledby="privacy-notice-title">
      <h2 id="privacy-notice-title">
        {nl
          ? "Geen cookies, wel handig om te weten"
          : "No cookies, just a quick note"}
      </h2>
      <p>
        {nl
          ? "Deze website gebruikt geen cookies of trackers. Alleen je taal, thema en spelvoortgang worden in je browser bewaard wanneer je die functies gebruikt."
          : "This website uses no cookies or trackers. Only your language, theme and game progress are saved in your browser when you use those features."}
      </p>
      <p>
        {nl
          ? "Kies je het lichte of donkere kleurthema? Dan onthoudt je browser die keuze voor je volgende bezoek."
          : "Choose the light or dark colour theme? Your browser remembers that choice for your next visit."}
      </p>
      <p className="privacy-notice-detail">
        {nl
          ? "Met ‘Begrepen’ onthouden we ook dat je deze melding hebt gesloten."
          : "Choosing ‘Got it’ also saves that you dismissed this notice."}
      </p>
      <div className="privacy-notice-actions">
        <a className="text-link" href={assetPath("/privacy/")}>
          Privacy & cookies
        </a>
        <button
          type="button"
          className="button button-primary"
          onClick={dismiss}
        >
          {nl ? "Begrepen" : "Got it"}
        </button>
      </div>
    </aside>
  );
}
