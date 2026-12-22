"use client";

import { useRef, useState } from "react";
import { content } from "@/data/content";
import {
  portfolioStorage,
  privacyMetadata,
  privacyStorageEvent,
} from "@/data/privacy";
import { PrivacyNotice } from "@/components/privacy-notice";
import { assetPath } from "@/lib/asset-path";
import { resetDiscoveries } from "@/lib/discovery/store";
import { useLanguage } from "@/lib/use-language";

export function PrivacyPage() {
  const { language, setLanguage } = useLanguage(privacyMetadata);
  const nl = language === "nl";
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearStatus, setClearStatus] = useState<"idle" | "done" | "failed">(
    "idle",
  );
  const clearButton = useRef<HTMLButtonElement>(null);
  const email = content.profile.email;

  function clearStorage() {
    try {
      resetDiscoveries();
      for (const { key } of portfolioStorage) localStorage.removeItem(key);
      window.dispatchEvent(new Event(privacyStorageEvent));
      setClearStatus("done");
    } catch {
      setClearStatus("failed");
    }
    setConfirmClear(false);
    clearButton.current?.focus();
  }

  return (
    <>
      <a className="skip-link" href="#privacy-content">
        {nl ? "Direct naar de inhoud" : "Skip to content"}
      </a>
      <header className="container privacy-header">
        <a href={assetPath("/")} className="text-link">
          ← {nl ? "Terug naar mijn portfolio" : "Back to my portfolio"}
        </a>
        <button
          type="button"
          className="language-button"
          lang={nl ? "en" : "nl"}
          aria-label={nl ? "Switch to English" : "Wissel naar Nederlands"}
          onClick={() => setLanguage(nl ? "en" : "nl")}
        >
          {nl ? "EN" : "NL"}
        </button>
      </header>
      <main
        id="privacy-content"
        className="container privacy-page"
        tabIndex={-1}
      >
        <p className="eyebrow">MATTY JUTTE</p>
        <h1>Privacy & cookies</h1>
        <p className="privacy-updated">
          {nl
            ? "Bijgewerkt op 22 december 2026"
            : "Updated on 22 December 2026"}
        </p>
        <p className="privacy-intro">
          {nl
            ? "Dit is mijn persoonlijke portfolio. Je kunt hier niets kopen en je hoeft geen account aan te maken. Hieronder lees je wat er met gegevens gebeurt als je de site bezoekt, de interactieve onderdelen gebruikt of mij mailt."
            : "This is my personal portfolio. There is nothing to buy here and you do not need an account. Here is what happens to data when you visit, use the interactive features or email me."}
        </p>

        <section aria-labelledby="privacy-owner">
          <h2 id="privacy-owner">
            {nl ? "Wie is verantwoordelijk?" : "Who is responsible?"}
          </h2>
          <p>
            {nl
              ? "Ik ben Matty Jutte, de beheerder van dit portfolio en verantwoordelijk voor de verwerking die ik hieronder beschrijf. Voor vragen of een verzoek over je gegevens kun je mailen naar "
              : "I am Matty Jutte, the owner of this portfolio and responsible for the processing I describe below. For questions or requests about your data, email "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p>
            {nl
              ? "Deze uitleg geldt voor dit portfolio, niet voor andere websites waarnaar ik link, zoals TypeFlow."
              : "This notice covers this portfolio, not other websites I link to, such as TypeFlow."}
          </p>
        </section>

        <section aria-labelledby="privacy-email">
          <h2 id="privacy-email">
            {nl ? "Als je mij mailt" : "When you email me"}
          </h2>
          <p>
            {nl
              ? "De contactknop opent je eigen mailprogramma. De website verstuurt zelf geen formuliergegevens. Als je een bericht verstuurt, ontvang ik je e-mailadres, eventuele naam, bericht en bijlagen via Gmail (Google). Ik gebruik die gegevens om je vraag te beantwoorden en het gesprek af te handelen."
              : "The contact button opens your own email app. This website does not submit form data. If you send a message, I receive your email address, any name, message and attachments through Gmail (Google). I use these to answer your question and handle our conversation."}
          </p>
          <p>
            {nl
              ? "De grondslag is mijn gerechtvaardigde belang om berichten die je zelf aan mij richt te beantwoorden. Je hoeft geen gegevens te verstrekken om de site te bekijken. Zonder een retouradres kan ik niet op een bericht antwoorden. Stuur alleen wat voor je vraag nodig is, geen identiteitsbewijs of andere gevoelige gegevens."
              : "The legal basis is my legitimate interest in responding to messages you choose to send me. You do not have to provide data to browse the site. I need a reply address to answer a message. Only send what is needed for your question, not identity documents or other sensitive information."}
          </p>
          <p>
            {nl
              ? "Afgehandelde contactmails over dit portfolio verwijder ik uiterlijk één jaar na afronding van het gesprek. Alleen als een concrete wettelijke verplichting of een lopend geschil dat nodig maakt, bewaar ik de daarvoor noodzakelijke gegevens langer. Ik gebruik deze berichten niet voor nieuwsbrieven of reclame."
              : "I delete completed contact correspondence about this portfolio within one year after the conversation ends. I only retain necessary data longer if a specific legal obligation or an ongoing dispute requires it. I do not use these messages for newsletters or advertising."}
          </p>
        </section>

        <section aria-labelledby="privacy-hosting">
          <h2 id="privacy-hosting">
            {nl ? "Bezoek en hosting" : "Visits and hosting"}
          </h2>
          <p>
            {nl
              ? "Mattyjutte.nl wordt gehost door Vercel. Bij een bezoek ontvangt de hostingdienst technische gegevens, zoals je IP-adres, het opgevraagde webadres, het tijdstip en informatie over je browser. Deze verwerking is nodig om de pagina te leveren, storingen te onderzoeken en misbruik tegen te gaan. Mijn grondslag hiervoor is het gerechtvaardigde belang van een werkende en veilige website."
              : "Mattyjutte.nl is hosted by Vercel. When you visit, the hosting service receives technical data such as your IP address, the requested URL, the time and information about your browser. This is needed to deliver the page, investigate faults and prevent abuse. My legal basis is the legitimate interest in running a working, secure website."}
          </p>
          <p>
            {nl
              ? "Als je dit portfolio via mattyjutte.github.io bezoekt, verzorgt GitHub Pages de hosting in plaats van Vercel. Ik houd zelf geen afzonderlijk bezoekersregister bij. Voor technische gegevens die de hostingdienst bewaart, hangen de bewaartermijnen af van het type log, de hostinginstellingen en wat nodig is voor beveiliging en probleemonderzoek. Je kunt mij om informatie over jouw gegevens vragen."
              : "If you visit this portfolio through mattyjutte.github.io, GitHub Pages provides hosting instead of Vercel. I do not maintain a separate visitor register. Retention of technical data held by the host depends on the type of log, hosting settings and what is needed for security and troubleshooting. You can contact me for information about your data."}
          </p>
          <p>
            {nl
              ? "Vercel, GitHub en Google kunnen gegevens buiten de Europese Economische Ruimte verwerken. Hun privacyinformatie beschrijft de betrokken organisaties, bewaartermijnen en waarborgen voor internationale doorgifte. Lees meer bij "
              : "Vercel, GitHub and Google may process data outside the European Economic Area. Their privacy information describes the organisations involved, retention and safeguards for international transfers. Read more at "}
            <a href="https://vercel.com/legal/privacy-notice">Vercel</a>,{" "}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              GitHub
            </a>{" "}
            {nl ? "en" : "and"}{" "}
            <a href="https://policies.google.com/privacy">Google</a>.
          </p>
        </section>

        <section aria-labelledby="privacy-cookies">
          <h2 id="privacy-cookies">
            {nl ? "Cookies en lokale opslag" : "Cookies and local storage"}
          </h2>
          <p>
            {nl
              ? "De sitecode plaatst geen cookies, analytics of advertentietrackers. Er zijn geen ingesloten video's, kaarten of socialmediawidgets. Lettertypen en afbeeldingen worden vanaf de site zelf geladen. Links naar andere websites laden die websites pas als je ze opent."
              : "The site code does not set cookies or use analytics or advertising trackers. There are no embedded videos, maps or social media widgets. Fonts and images load from this site. Links to other websites only load those sites when you open them."}
          </p>
          <p>
            {nl
              ? "Voor functies die je gebruikt, bewaart de site het volgende in localStorage: opslag in jouw browser. Deze gegevens worden door de sitecode niet naar mij of een andere server gestuurd en bevatten geen bezoekers-ID."
              : "For features you use, the site stores the following in localStorage, which is storage in your own browser. The site code does not send this data to me or another server, and it contains no visitor ID."}
          </p>
          <dl className="privacy-storage-list">
            {portfolioStorage.map((item) => (
              <div key={item.key}>
                <dt>
                  <code>{item.key}</code>
                </dt>
                <dd>{item[language]}</dd>
              </div>
            ))}
          </dl>
          <p>
            {nl
              ? "Deze opslag heeft geen automatische vervaldatum en blijft staan tot je haar wist of je browser haar opruimt. De melding over cookies en lokale opslag geeft uitleg. Met ‘Begrepen’ sluit je de melding; je geeft daarmee geen toestemming voor tracking. Ook zonder browseropslag kun je de site gebruiken; voorkeuren en records worden dan niet onthouden na het bezoek."
              : "This storage has no automatic expiry and remains until you clear it or your browser removes it. The cookies and local storage notice provides information. ‘Got it’ dismisses the notice; it does not give consent to tracking. You can also use the site without browser storage; preferences and records then do not persist after your visit."}
          </p>
          <div className="privacy-clear">
            <button
              ref={clearButton}
              type="button"
              className="button button-secondary"
              aria-expanded={confirmClear}
              aria-controls="privacy-clear-confirm"
              onClick={() => {
                setConfirmClear(!confirmClear);
                setClearStatus("idle");
              }}
            >
              {nl ? "Wis opgeslagen sitegegevens" : "Clear saved site data"}
            </button>
            <div id="privacy-clear-confirm" hidden={!confirmClear}>
              <p>
                {nl
                  ? "Taal, thema, ontdekkingen, spelrecords en de gesloten privacymelding wissen? De melding verschijnt dan opnieuw. Je huidige weergave blijft tot je de pagina herlaadt. Gegevens van andere toepassingen blijven behouden."
                  : "Clear language, theme, discoveries, game records and the dismissed privacy notice? The notice will appear again. Your current display stays until you reload. Data from other applications is kept."}
              </p>
              <div className="game-actions">
                <button
                  type="button"
                  className="button button-primary"
                  onClick={clearStorage}
                >
                  {nl ? "Ja, sitegegevens wissen" : "Yes, clear site data"}
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setConfirmClear(false);
                    clearButton.current?.focus();
                  }}
                >
                  {nl ? "Annuleren" : "Cancel"}
                </button>
              </div>
            </div>
            <p role="status">
              {clearStatus === "done"
                ? nl
                  ? "Opgeslagen sitegegevens gewist. Deze actie verwijdert geen e-mails."
                  : "Saved site data cleared. This does not delete emails."
                : clearStatus === "failed"
                  ? nl
                    ? "Niet alles kon worden gewist. Verwijder de sitegegevens via je browserinstellingen."
                    : "Some data could not be cleared. Remove the site data in your browser settings."
                  : ""}
            </p>
          </div>
        </section>

        <section aria-labelledby="privacy-rights">
          <h2 id="privacy-rights">{nl ? "Je rechten" : "Your rights"}</h2>
          <p>
            {nl
              ? "Je kunt vragen welke persoonsgegevens ik van je heb, om een kopie vragen en onjuiste gegevens laten corrigeren. Je kunt ook verzoeken om verwijdering of beperking en bezwaar maken tegen verwerking op basis van gerechtvaardigd belang. Het recht op overdraagbaarheid geldt voor zover de wettelijke voorwaarden daarvoor zijn vervuld."
              : "You can ask what personal data I hold about you, request a copy and ask for incorrect data to be corrected. You can also request erasure or restriction and object to processing based on legitimate interests. The right to data portability applies where its legal conditions are met."}
          </p>
          <p>
            {nl ? "Mail je verzoek naar " : "Email your request to "}
            <a href={`mailto:${email}`}>{email}</a>
            {nl
              ? ". Ik reageer in beginsel binnen één maand. Als meer tijd wettelijk is toegestaan, leg ik dat binnen die maand uit. Ik kan alleen gegevens behandelen waarover ik beschik; lokale spelrecords staan uitsluitend in je browser. Stuur niet alvast een kopie van je identiteitsbewijs mee."
              : ". I normally respond within one month. If the law permits more time, I explain this within that month. I can only handle data I hold; local game records exist only in your browser. Do not send a copy of your identity document in advance."}
          </p>
          <p>
            {nl
              ? "Je kunt ook een klacht indienen bij de "
              : "You can also lodge a complaint with the "}
            <a href="https://autoriteitpersoonsgegevens.nl/een-tip-of-klacht-indienen-bij-de-ap">
              Autoriteit Persoonsgegevens
            </a>
            {nl
              ? " of de privacytoezichthouder in het land waar je woont of werkt."
              : " or the data protection authority where you live or work."}
          </p>
          <p>
            {nl
              ? "Ik verkoop geen bezoekersgegevens en gebruik ze niet voor profilering of geautomatiseerde beslissingen met rechtsgevolgen."
              : "I do not sell visitor data or use it for profiling or automated decisions with legal effects."}
          </p>
        </section>

        <section aria-labelledby="privacy-accessibility">
          <h2 id="privacy-accessibility">
            {nl
              ? "Toegankelijkheid en vragen over inhoud"
              : "Accessibility and content questions"}
          </h2>
          <p>
            {nl
              ? "De site heeft toetsenbordbediening, beschrijvende afbeeldingsteksten, een lichte en donkere weergave en opties om animatie te pauzeren. De rustige weergave vind je in het ontdekkingenboekje; de site volgt ook je systeemvoorkeur voor minder beweging. Dit is geen verklaring van volledige WCAG-conformiteit."
              : "The site provides keyboard controls, descriptive image text, light and dark themes and options to pause animation. Calm view is in the discovery notebook; the site also respects your system preference for reduced motion. This is not a declaration of full WCAG conformance."}
          </p>
          <p>
            {nl
              ? "Loop je ergens vast, klopt er iets niet of heb je een vraag over beeldrechten? Mail mij met de betreffende pagina en een korte uitleg. Dan kan ik het onderzoeken."
              : "If you cannot use something, spot an error or have a question about image rights, email me the page and a brief explanation so I can investigate."}
          </p>
          <p>
            {nl ? "Lettertype en iconen: " : "Font and icons: "}
            <a href={assetPath("/licenses/Geist-OFL.txt")}>Geist (SIL OFL)</a>
            {" · "}
            <a href={assetPath("/licenses/Lucide-LICENSE.txt")}>
              Lucide / Feather (ISC / MIT)
            </a>
            .
          </p>
        </section>
      </main>
      <footer className="container privacy-footer">
        <a href={assetPath("/")}>
          ← {nl ? "Terug naar mijn portfolio" : "Back to my portfolio"}
        </a>
      </footer>
      <PrivacyNotice language={language} />
    </>
  );
}
