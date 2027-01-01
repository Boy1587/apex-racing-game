import assert from "node:assert/strict";
import test from "node:test";
import { advanceRace, awardForPlace, chooseAiStrategy, completeEvent, isEventUnlocked } from "./race-logic.mjs";

test("race advances through all three laps and finishes on the third crossing", () => {
  assert.deepEqual(advanceRace(0, 0), { distance: 0, lap: 1, finished: false });
  assert.deepEqual(advanceRace(1, 0.2), { distance: 1.2, lap: 2, finished: false });
  assert.deepEqual(advanceRace(2.999, 0.002), { distance: 3.001, lap: 3, finished: true });
});

test("race rewards increase for podium finishes", () => {
  assert.deepEqual(awardForPlace(1), { xp: 500, credits: 1200 });
  assert.deepEqual(awardForPlace(3), { xp: 300, credits: 700 });
  assert.deepEqual(awardForPlace(8), { xp: 180, credits: 350 });
  assert.deepEqual(awardForPlace(1, 2), { xp: 800, credits: 1920 });
});

test("career events unlock in order and first completions award collection cars", () => {
  const roundOne = completeEvent([], 0, 3);
  assert.deepEqual(roundOne, { completedEvents: [0], selectedEvent: 1, unlockedCars: [1], firstFinish: true });
  assert.equal(isEventUnlocked(1, roundOne.completedEvents), true);
  assert.equal(isEventUnlocked(2, roundOne.completedEvents), false);

  const roundTwo = completeEvent(roundOne.completedEvents, 1, 3);
  assert.deepEqual(roundTwo.unlockedCars, [2, 3]);
  assert.equal(isEventUnlocked(2, roundTwo.completedEvents), true);
  assert.deepEqual(completeEvent(roundTwo.completedEvents, 1, 3).unlockedCars, []);

  const roundThree = completeEvent(roundTwo.completedEvents, 2, 3);
  assert.deepEqual(roundThree.unlockedCars, [4, 5]);
  assert.equal(roundThree.selectedEvent, 2);
});

test("AI chooses passing, defensive, and catch-up behavior from race gaps", () => {
  const pass = chooseAiStrategy(1, -2.15, -2.15, [{ distance: 1.04, lane: -2.15 }], 0);
  assert.deepEqual(pass, { lane: 2.8, paceMultiplier: 1.18, mode: "overtake" });

  const defend = chooseAiStrategy(1, 2.15, 2.15, [{ distance: 0.98, lane: 2.15 }], 0);
  assert.deepEqual(defend, { lane: 1.25, paceMultiplier: 1.08, mode: "defend" });

  const catchUp = chooseAiStrategy(1, -2.15, -2.15, [], 0.1);
  assert.deepEqual(catchUp, { lane: -2.15, paceMultiplier: 1.1, mode: "catch-up" });
});
