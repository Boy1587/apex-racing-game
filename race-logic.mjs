export function advanceRace(distance, distanceStep, totalLaps = 3) {
  const nextDistance = distance + distanceStep;
  return {
    distance: nextDistance,
    lap: Math.min(totalLaps, Math.floor(nextDistance) + 1),
    finished: nextDistance >= totalLaps
  };
}

export function awardForPlace(place, eventIndex = 0) {
  const base = place === 1 ? { xp: 500, credits: 1200 }
    : place <= 3 ? { xp: 300, credits: 700 }
      : { xp: 180, credits: 350 };
  const multiplier = 1 + eventIndex * 0.3;
  return {
    xp: Math.round(base.xp * multiplier),
    credits: Math.round(base.credits * multiplier)
  };
}

export function isEventUnlocked(index, completedEvents) {
  return index === 0 || completedEvents.includes(index - 1);
}

export function completeEvent(completedEvents, index, totalEvents) {
  const firstFinish = !completedEvents.includes(index);
  const unlockedCars = firstFinish ? [[1], [2, 3], [4, 5]][index] || [] : [];
  return {
    completedEvents: firstFinish ? [...completedEvents, index].sort((a, b) => a - b) : completedEvents,
    selectedEvent: index < totalEvents - 1 ? index + 1 : index,
    unlockedCars,
    firstFinish
  };
}

export function chooseAiStrategy(distance, lane, baseLane, rivals, playerGap) {
  const ahead = rivals.filter(rival => rival.distance > distance)
    .sort((a, b) => a.distance - b.distance)[0];
  const behind = rivals.filter(rival => rival.distance < distance)
    .sort((a, b) => b.distance - a.distance)[0];
  const gapAhead = ahead ? ahead.distance - distance : Infinity;
  const gapBehind = behind ? distance - behind.distance : Infinity;

  if (ahead && gapAhead < 0.075 && Math.abs(ahead.lane - lane) < 1.5) {
    return { lane: baseLane > 0 ? -2.8 : 2.8, paceMultiplier: 1.18, mode: "overtake" };
  }
  if (behind && gapBehind < 0.04 && Math.abs(behind.lane - lane) < 1.5) {
    return { lane: Math.sign(baseLane) * 1.25, paceMultiplier: 1.08, mode: "defend" };
  }
  if (playerGap > 0 && playerGap < 0.16) {
    return { lane: baseLane, paceMultiplier: 1.1, mode: "catch-up" };
  }
  return { lane: baseLane, paceMultiplier: 1, mode: "pace" };
}
