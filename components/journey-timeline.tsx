"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import { useLanguage } from "@/lib/use-language";
import {
  durationLabel,
  periodRange,
  rangePosition,
  yearPoint,
} from "@/lib/journey";
import "./journey-timeline.css";

function currentDate() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Amsterdam",
  }).format(new Date());
}

function subscribeToDate(onChange: () => void) {
  // Keep ongoing periods current, including a tab left open over New Year.
  const timer = window.setInterval(onChange, 60 * 60 * 1000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}

export function JourneyTimeline({ initialDate }: { initialDate: string }) {
  const { content, language } = useLanguage();
  const today = useSyncExternalStore(
    subscribeToDate,
    currentDate,
    () => initialDate,
  );
  const experience = content.experience;
  const labels = experience.journey;
  const [reversed, setReversed] = useState(false);
  const id = useId();

  const groups = [
    {
      key: "work",
      title: experience.workTitle,
      icon: "briefcase",
      items: experience.jobs,
    },
    {
      key: "education",
      title: experience.educationTitle,
      icon: "graduation",
      items: experience.education,
    },
  ].map((group) => ({
    ...group,
    items: group.items
      .map((item, index) => ({
        ...item,
        id: `${group.key}-${index}`,
        ...periodRange(item.timeline, today),
      }))
      .sort((a, b) => (reversed ? b.start - a.start : a.start - b.start)),
  }));
  const periods = groups.flatMap((group) => group.items);
  const firstYear = Math.floor(
    Math.min(...periods.map((period) => period.start)),
  );
  const now = yearPoint(today);
  const lastYear = Math.max(now, ...periods.map((period) => period.end));
  const span = lastYear - firstYear;
  const position = (date: number) =>
    ((reversed ? lastYear - date : date - firstYear) / span) * 100;
  const years = Array.from(
    { length: Math.floor(lastYear) - firstYear + 1 },
    (_, index) => firstYear + index,
  );
  // Avoid overlapping the current-year label and "Now" early in the year.
  const labeledYears = years.filter((year) => lastYear - year >= 0.55);

  return (
    <div className="journey" data-reversed={reversed}>
      <div className="journey-toolbar">
        <div>
          <p className="eyebrow">MJ / {labels.label}</p>
          <p className="journey-hint">{labels.hint}</p>
        </div>
        <button
          type="button"
          className="journey-reverse"
          aria-pressed={reversed}
          onClick={() => setReversed(!reversed)}
        >
          <span aria-hidden="true">↔</span> {labels.reverse}
        </button>
      </div>

      <div className="journey-axis" aria-hidden="true">
        <span className="journey-direction">
          {reversed ? labels.newestFirst : labels.oldestFirst}
        </span>
        <div className="journey-scale">
          {labeledYears.map((year) => (
            <span
              key={year}
              className="journey-year"
              data-first={year === firstYear}
              style={{ left: `${position(year)}%` }}
            >
              {year}
            </span>
          ))}
          <span
            className="journey-year journey-now"
            style={{ left: `${position(lastYear)}%` }}
          >
            {labels.current}
          </span>
        </div>
      </div>
      <p className="sr-only" role="status">
        {language === "nl"
          ? `Jaarschaal van ${firstYear} tot nu (${today.slice(0, 4)}). ${reversed ? "Nieuwste eerst." : "Oudste eerst."}`
          : `Year scale from ${firstYear} to now (${today.slice(0, 4)}). ${reversed ? "Newest first." : "Oldest first."}`}
      </p>

      {groups.map((group) => (
        <section
          key={group.key}
          className="journey-group"
          data-side={group.key}
          aria-labelledby={`${id}-${group.key}`}
        >
          <h3 className="journey-heading" id={`${id}-${group.key}`}>
            <Icon name={group.icon} size={19} />
            {group.title}
          </h3>
          <ol className="journey-stops">
            {group.items.map((step) => {
              const range = rangePosition(
                step.start,
                step.end,
                firstYear,
                lastYear,
                reversed,
              );
              const duration = durationLabel(step.start, step.end, language);
              return (
                <li className="journey-stop" key={step.id} data-step={step.id}>
                  <details className="journey-card">
                    <summary className="journey-summary">
                      <span className="journey-summary-copy">
                        <strong className="journey-title">{step.title}</strong>
                        <span className="journey-organization">
                          {step.organization}
                        </span>
                      </span>
                      <span className="journey-range">
                        <span
                          className="journey-range-drawing"
                          aria-hidden="true"
                        >
                          {years.map((year) => (
                            <span
                              className="journey-guide"
                              key={year}
                              style={{ left: `${position(year)}%` }}
                            />
                          ))}
                          <span className="journey-range-baseline" />
                          <span
                            className="journey-duration-bar"
                            data-current={step.ongoing}
                            data-start={step.start}
                            data-end={step.end}
                            style={{
                              left: `${range.left}%`,
                              width: `${range.width}%`,
                            }}
                          >
                            <span className="journey-range-start" />
                            <span className="journey-range-end" />
                          </span>
                        </span>
                        <span className="journey-period">
                          <span>{step.period}</span>
                          <span className="journey-duration">
                            {duration}
                            {step.ongoing && (
                              <span className="journey-current">
                                {labels.current}
                              </span>
                            )}
                          </span>
                        </span>
                      </span>
                      <Icon
                        name="chevronRight"
                        size={17}
                        className="journey-expand"
                      />
                    </summary>
                    <div className="journey-description">
                      <p>{step.description}</p>
                      {"href" in step && step.href && (
                        <a className="text-link" href={step.href}>
                          {step.linkLabel}
                          <Icon name="arrowUpRight" size={15} />
                        </a>
                      )}
                      {"detail" in step && (
                        <span className="education-detail">
                          <Icon name="check" size={14} />
                          {step.detail}
                        </span>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <p className="journey-footnote">
        {language === "nl"
          ? "Eén jaar heeft overal dezelfde breedte. Periodes kunnen tegelijk lopen."
          : "One year has the same width throughout. Periods can overlap."}
      </p>
      <noscript>
        <style>{`.journey-reverse{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
