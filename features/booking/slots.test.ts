import assert from "node:assert/strict";
import { test } from "node:test";

import { BOOKING_RULES } from "@/features/booking/rules";
import { computeOpenSlots, type BookingRules } from "@/features/booking/slots";
import type { BusyTime } from "@/lib/google-calendar";

// Karachi is UTC+5 all year, so 09:00 to 17:00 there is 04:00 to 12:00 UTC.
const RULES: BookingRules = {
  ...BOOKING_RULES,
  timeZone: "Asia/Karachi",
  workingDays: [1, 2, 3, 4, 5],
  opensAtHour: 9,
  closesAtHour: 17,
  slotStepMinutes: 30,
  bufferMinutes: 15,
  minimumNoticeHours: 24,
  maxDaysAhead: 7,
};

/** A Thursday, 10:00 in Karachi. */
const NOW = new Date("2027-01-07T05:00:00Z");

const busyTime = (start: string, end: string): BusyTime => ({
  start: new Date(start),
  end: new Date(end),
});

function starts(now: Date, busy: BusyTime[] = [], rules = RULES): string[] {
  return computeOpenSlots({ now, busy }, rules).map((slot) =>
    slot.start.toISOString(),
  );
}

const onDay = (day: string, list: string[]) =>
  list.filter((start) => start.startsWith(day));

test("returns plain, sorted 30-minute slots", () => {
  const slots = computeOpenSlots({ now: NOW, busy: [] }, RULES);

  assert.ok(slots.length > 0);
  for (const [index, { start, end }] of slots.entries()) {
    assert.equal(Object.getPrototypeOf(start), Date.prototype);
    assert.equal(Object.getPrototypeOf(end), Date.prototype);
    assert.equal(end.getTime() - start.getTime(), 30 * 60 * 1000);
    if (index > 0) assert.ok(start > slots[index - 1].start);
  }
});

test("skips the weekend by the business's day, not the UTC day", () => {
  // Auckland is UTC+13 in January, so its Monday morning is Sunday in UTC.
  const list = starts(NOW, [], { ...RULES, timeZone: "Pacific/Auckland" });

  assert.ok(list.includes("2027-01-10T20:00:00.000Z"));
  // Friday evening UTC is already Saturday there.
  assert.deepEqual(onDay("2027-01-08T2", list), []);
  assert.deepEqual(onDay("2027-01-09", list), []);
});

test("ends every call by the closing hour", () => {
  const friday = onDay("2027-01-08", starts(NOW));

  assert.equal(friday.at(-1), "2027-01-08T11:30:00.000Z");
});

test("keeps the buffer free on both sides, allowing the exact boundary", () => {
  const exact = starts(NOW, [
    busyTime("2027-01-08T06:45:00Z", "2027-01-08T07:15:00Z"),
  ]);
  // 06:00 to 06:30 ends exactly 15 minutes before, 07:30 starts 15 minutes after.
  assert.ok(exact.includes("2027-01-08T06:00:00.000Z"));
  assert.ok(!exact.includes("2027-01-08T06:30:00.000Z"));
  assert.ok(!exact.includes("2027-01-08T07:00:00.000Z"));
  assert.ok(exact.includes("2027-01-08T07:30:00.000Z"));

  const oneMinuteWider = starts(NOW, [
    busyTime("2027-01-08T06:44:00Z", "2027-01-08T07:16:00Z"),
  ]);
  assert.ok(!oneMinuteWider.includes("2027-01-08T06:00:00.000Z"));
  assert.ok(!oneMinuteWider.includes("2027-01-08T07:30:00.000Z"));
});

test("includes a start exactly at the minimum notice", () => {
  assert.equal(starts(NOW)[0], "2027-01-08T05:00:00.000Z");
  assert.equal(
    starts(new Date(NOW.getTime() + 1))[0],
    "2027-01-08T05:30:00.000Z",
  );
});

test("includes a start exactly at the horizon", () => {
  assert.equal(starts(NOW).at(-1), "2027-01-14T05:00:00.000Z");
  assert.equal(
    starts(new Date(NOW.getTime() - 1)).at(-1),
    "2027-01-14T04:30:00.000Z",
  );
});

test("offers nothing on a day that is busy all day", () => {
  // Midnight to midnight in Karachi.
  const list = starts(NOW, [
    busyTime("2027-01-07T19:00:00Z", "2027-01-08T19:00:00Z"),
  ]);

  assert.deepEqual(onDay("2027-01-08", list), []);
  assert.equal(list[0], "2027-01-11T04:00:00.000Z");
});

test("keeps the same local hours across a clock change", () => {
  const rules = { ...RULES, timeZone: "America/New_York" };
  // Clocks go forward on 14 March 2027 and back on 7 November 2027.
  const spring = starts(new Date("2027-03-11T12:00:00Z"), [], rules);
  assert.equal(onDay("2027-03-12", spring)[0], "2027-03-12T14:00:00.000Z");
  assert.equal(onDay("2027-03-15", spring)[0], "2027-03-15T13:00:00.000Z");
  assert.equal(onDay("2027-03-15", spring).at(-1), "2027-03-15T20:30:00.000Z");

  const autumn = starts(new Date("2027-11-04T12:00:00Z"), [], rules);
  assert.equal(onDay("2027-11-05", autumn)[0], "2027-11-05T13:00:00.000Z");
  assert.equal(onDay("2027-11-08", autumn)[0], "2027-11-08T14:00:00.000Z");
});

test("does not depend on the server's time zone", (t) => {
  const original = process.env.TZ;
  t.after(() => {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  });

  // Every half hour of the day, across both sides' clock changes.
  const rules = {
    ...RULES,
    workingDays: [0, 1, 2, 3, 4, 5, 6],
    opensAtHour: 0,
    closesAtHour: 24,
    maxDaysAhead: 20,
  };
  const run = () =>
    ["Asia/Karachi", "America/New_York", "Europe/London"].flatMap((timeZone) =>
      ["2027-03-07T12:00:00Z", "2027-10-28T12:00:00Z"].map((now) =>
        starts(new Date(now), [], { ...rules, timeZone }),
      ),
    );

  process.env.TZ = "UTC";
  const expected = run();

  // Hours the clocks skip or repeat must not produce the same start twice.
  for (const list of expected) assert.equal(new Set(list).size, list.length);

  for (const timeZone of [
    "Asia/Karachi",
    "America/New_York",
    "Europe/London",
    "Pacific/Auckland",
    "America/Los_Angeles",
  ]) {
    process.env.TZ = timeZone;
    // Proves the change took effect, or the comparison would show nothing.
    assert.equal(Intl.DateTimeFormat().resolvedOptions().timeZone, timeZone);
    assert.deepEqual(run(), expected, timeZone);
  }
});
