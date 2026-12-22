export const privacyNoticeKey = "portfolio-privacy-notice-v1";
export const privacyStorageEvent = "portfolio-privacy-storage-change";

export const privacyMetadata = {
  nl: {
    title: "Privacy & cookies — Matty Jutte",
    description:
      "Hoe mijn persoonlijke portfolio omgaat met contactmails, hostinggegevens en lokale browseropslag, en hoe je je gegevens kunt wissen.",
  },
  en: {
    title: "Privacy & cookies — Matty Jutte",
    description:
      "How my personal portfolio handles contact emails, hosting data and local browser storage, and how to clear your data.",
  },
};

export const portfolioStorage = [
  {
    key: privacyNoticeKey,
    nl: "Onthoudt dat je de melding over cookies en lokale opslag hebt gesloten.",
    en: "Remembers that you dismissed the cookies and local storage notice.",
  },
  {
    key: "portfolio-theme",
    nl: "Je gekozen lichte of donkere weergave.",
    en: "Your chosen light or dark theme.",
  },
  {
    key: "portfolio-language",
    nl: "Je gekozen taal: Nederlands of Engels.",
    en: "Your chosen language: Dutch or English.",
  },
  {
    key: "portfolio-discoveries-v1",
    nl: "Ontdekte onderdelen en je beste golf- en reactietestscore.",
    en: "Discovered features and your best golf and reaction-test scores.",
  },
] as const;
