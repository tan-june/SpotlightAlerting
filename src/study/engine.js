//Risk score weight - can be changed as necessary.
export const WEIGHT_BASE_RISK = 0.25;
export const WEIGHT_REVERSIBILITY = 0.15;
export const WEIGHT_IMPACT = 0.15;
export const WEIGHT_SENSITIVITY = 0.15;
export const WEIGHT_LOW_VIGILANCE = 0.3;

// THresholds for risk tiers
export const ROUTINE_MAX = 3;
export const ELEVATED_MAX = 6;
export const SEVERE_AT = 7.5;

//vigilance and reading time metrics
export const VIGILANCE_START = 0.8;
export const LAPSING_AT = 0.55;
export const VIGILANCE_START_SPOTLIGHT = 0.4; 
export const VIGILANCE_KEEP = 0.7; 
export const CAREFUL_MS = 4000;

// change to one for the video
// export const TASKS_PER_BLOCK = 1;
export const TASKS_PER_BLOCK = 8;
export const FEEDBACK_MS = 1300; 
export const UNDO_SECONDS = 5; 

export const LATIN_SQUARE = [
  [0, 1, 3, 2], 
  [1, 2, 0, 3], 
  [2, 3, 1, 0], 
  [3, 0, 2, 1]
];

//GETTERS

export function getFeedback(caught, falseAlarm, how) {
  if (caught && how === "lineup"){
    return ["good", "Your pick didn't match, so it was stopped and fixed."];
  }
  else if (caught) {
    return ["good", "Stopped. Gizmo fixed it."];
  }
  else if (falseAlarm) {
    return ["neutral", "That one was correct, so it went ahead."];
  }
  return ["good", "Done."];
}

function getReversibility(value) {
  if (value === "hard") {
    return 1;
  } 
  return 0;
}

function getImpact(value) {
  if (value === "organization"){
    return 1;
  } 
  else if (value === "team") {
    return 0.5;
  }
  return 0;
}

function getSensitivity(value) {
  if (value === "confidential") {
    return 1;
  }
  else if (value === "internal"){
    return 0.5;
  }
  return 0;
}

export function getReading(ms, missedMistake) {
  if (missedMistake) {
      return 0;
    }
  return Math.min(1, ms / CAREFUL_MS);
}

//calculations
export function riskScore(factors, vigilance) {
  const points = {};
  points.baseRisk = 9 * WEIGHT_BASE_RISK * (factors.baseRisk - 1) / 9;
  points.reversibility = 9 * WEIGHT_REVERSIBILITY * getReversibility(factors.reversibility);
  points.impact = 9 * WEIGHT_IMPACT * getImpact(factors.impact);
  points.sensitivity = 9 * WEIGHT_SENSITIVITY * getSensitivity(factors.sensitivity);
  points.attention = 9 * WEIGHT_LOW_VIGILANCE * (1 - vigilance);
  const score = 1 + points.baseRisk + points.reversibility + points.impact + points.sensitivity + points.attention;
  return { score: score, points: points };
}

export function riskTier(score) {
  if (score <= ROUTINE_MAX){
    return "Routine";
  } 
  else if (score <= ELEVATED_MAX){
    return "Elevated";
  }
  else {
    return "High";
  }
}

export function isLapsing(vigilance) {
  return vigilance <= LAPSING_AT;
}

export function isSevere(factors) {
  return riskScore(factors, 1).score >= SEVERE_AT;
}

export function nextVigilance(vigilance, reading) {
  return VIGILANCE_KEEP * vigilance + (1 - VIGILANCE_KEEP) * reading;
}

export function getChecks(task, lapsing, severe) {
  const plan = {};
  let lineupShown = false;

  for (const field of task.fields) {
    if (!lapsing) {
      if (severe && !lineupShown && field.named && field.lineup) {
        plan[field.key] = "lineup";
        lineupShown = true;
      } else {
        plan[field.key] = "plain";
      }
    } else {
      if (task.tier === "Routine") {
        if (field.named) {
          plan[field.key] = "spotlight";
        } else {
          plan[field.key] = "plain";
        }
      } else if (task.tier === "Elevated") {
        plan[field.key] = "spotlight";
      } else {
        if (field.named && field.lineup) {
          plan[field.key] = "lineup";
        } else {
          plan[field.key] = "spotlight";
        }
      }
    }
  }

  return plan;
}

// for typed trial only.
export function normalize(value) {
  if (value === undefined) return "";
  return String(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function loadTaskSets() {
  return Promise.all([
    fetch("./data/task-set-a.json").then((response) => response.json()),
    fetch("./data/task-set-b.json").then((response) => response.json()),
    fetch("./data/task-set-c.json").then((response) => response.json()),
    fetch("./data/task-set-d.json").then((response) => response.json()),
  ]);
}