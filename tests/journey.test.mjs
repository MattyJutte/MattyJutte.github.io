import assert from "node:assert/strict";
import test from "node:test";
import {
  durationLabel,
  periodRange,
  rangePosition,
  yearPoint,
} from "../lib/journey.ts";

const today = "2026-12-20";
const close = (actual, expected) =>
  assert.ok(
    Math.abs(actual - expected) < 1e-8,
    `${actual} should equal ${expected}`,
  );

test("five-year school period occupies five years on a shared scale", () => {
  const school = periodRange({ start: "2019", end: "2024" }, today);
  const job = periodRange({ start: "2022-11", end: "2023-04" }, today);
  const max = yearPoint(today);
  const schoolBar = rangePosition(school.start, school.end, 2019, max, false);
  const jobBar = rangePosition(job.start, job.end, 2019, max, false);
  close(school.end - school.start, 5);
  close(job.end - job.start, 0.5);
  close(schoolBar.width / jobBar.width, 10);
  assert.equal(durationLabel(school.start, school.end, "nl"), "5 jaar");
  assert.equal(durationLabel(job.start, job.end, "en"), "6 mo");
});

test("overlapping periods retain their independent start dates", () => {
  const school = periodRange({ start: "2019", end: "2024" }, today);
  const pex = periodRange({ start: "2023-05", end: null }, today);
  assert.ok(pex.start > school.start && pex.start < school.end);
  assert.ok(pex.end > school.end);
  assert.equal(pex.ongoing, true);
  assert.equal(school.ongoing, false);
  close(
    rangePosition(pex.start, pex.end, 2019, pex.end, false).left +
      rangePosition(pex.start, pex.end, 2019, pex.end, false).width,
    100,
  );
});

test("reversing mirrors positions without changing durations", () => {
  const school = rangePosition(2019, 2024, 2019, 2027, false);
  const reversed = rangePosition(2019, 2024, 2019, 2027, true);
  close(school.width, reversed.width);
  close(reversed.left, 100 - school.left - school.width);
  close(rangePosition(2023, 2027, 2019, 2027, true).left, 0);
});

test("ongoing periods grow without changing the saved start", () => {
  const period = { start: "2023-05", end: null };
  const first = periodRange(period, "2026-12-20");
  const later = periodRange(period, "2027-12-20");
  close(later.end - first.end, 1);
  close(later.start, first.start);
  assert.equal(durationLabel(first.start, first.end, "nl"), "3 jaar · 7 mnd");
});

test("month endpoints include the final month and wrap December correctly", () => {
  const range = periodRange({ start: "2023-12", end: "2023-12" }, today);
  close(range.end, 2024);
  close(range.end - range.start, 1 / 12);
  assert.equal(durationLabel(range.start, range.end, "nl"), "1 mnd");
  assert.ok(yearPoint("2024-02-29") < yearPoint("2024-03-01"));
});

test("invalid dates and inverted intervals do not silently draw misleading bars", () => {
  for (const date of ["bad", "2026-13", "2026-02-30", "2026-00-01"]) {
    assert.throws(() => yearPoint(date));
  }
  assert.throws(() => periodRange({ start: "2024", end: "2023" }, today));
  assert.throws(() => rangePosition(2020, 2024, 2021, 2026, false));
});
