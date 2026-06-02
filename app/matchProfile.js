import {
  STYLE_ORDER,
  STYLE_LABELS,
  VISUAL_SERIES,
  getStyleByLetter,
  ANSWER_TO_LETTER,
} from "./data";

/* ====================== */
/* Utils */
/* ====================== */

function createEmptyScoreMap() {
  return STYLE_ORDER.reduce((acc, letter) => {
    acc[letter] = 0;
    return acc;
  }, {});
}

function countAnsweredValues(record = {}) {
  return Object.values(record).filter(
    (value) => value !== undefined && value !== null && value !== ""
  ).length;
}

function getSortedLetters(scoreMap = {}) {
  return [...STYLE_ORDER].sort((a, b) => {
    const diff = (scoreMap[b] || 0) - (scoreMap[a] || 0);
    if (diff !== 0) return diff;
    return STYLE_ORDER.indexOf(a) - STYLE_ORDER.indexOf(b);
  });
}

/* ====================== */
/* Calculs */
/* ====================== */

function computePersonalityScores(personalityAnswers = {}) {
  const scores = createEmptyScoreMap();

  Object.values(personalityAnswers).forEach((selectedNumber) => {
    const letter = ANSWER_TO_LETTER[selectedNumber];
    if (letter) {
      scores[letter] += 1;
    }
  });

  return scores;
}

function computeVisualScores(visualAnswers = {}, profileType = "Femme") {
  const scores = createEmptyScoreMap();
  const series = VISUAL_SERIES[profileType] || [];

  series.forEach((serie) => {
    const selected = visualAnswers[serie.id];

    if (!selected) return;

    const index = Number(selected) - 1;
    const letter = serie.choices[index];

    if (letter) {
      scores[letter] += 1;
    }
  });

  return scores;
}

function computeTotalScores(personalityScores = {}, visualScores = {}) {
  const total = createEmptyScoreMap();

  STYLE_ORDER.forEach((letter) => {
    total[letter] =
      (personalityScores[letter] || 0) +
      (visualScores[letter] || 0);
  });

  return total;
}

/* ====================== */
/* Ranking */
/* ====================== */

function buildRanking(totalScores, personalityScores, visualScores) {
  return getSortedLetters(totalScores).map((letter) => ({
    letter,
    name: STYLE_LABELS[letter],
    score: totalScores[letter] || 0,
    personalityScore: personalityScores[letter] || 0,
    visualScore: visualScores[letter] || 0,
    profile: getStyleByLetter(letter),
  }));
}

/* ====================== */
/* Confiance */
/* ====================== */

function buildConfidence({
  primaryLetter,
  secondaryLetter,
  totalScores,
  personalityTop,
  visualTop,
}) {
  const primary = primaryLetter ? totalScores[primaryLetter] || 0 : 0;
  const secondary = secondaryLetter ? totalScores[secondaryLetter] || 0 : 0;

  const gap = primary - secondary;

  let confidenceLabel = "Moyen";
  let confidenceScore = 65;

  if (gap >= 4) {
    confidenceLabel = "Fort";
    confidenceScore = 90;
  } else if (gap >= 2) {
    confidenceLabel = "Bon";
    confidenceScore = 78;
  } else {
    confidenceLabel = "À confirmer";
    confidenceScore = 52;
  }

  const coherence =
    personalityTop && visualTop ? personalityTop === visualTop : null;

  if (coherence === true) {
    confidenceScore = Math.min(100, confidenceScore + 10);
  }

  if (coherence === false && gap <= 1) {
    confidenceScore = Math.max(40, confidenceScore - 8);
  }

  return {
    confidenceLabel,
    confidenceScore,
    scoreGap: gap,
    coherenceTop: coherence,
  };
}

/* ====================== */
/* Insights */
/* ====================== */

function buildExpertInsights({
  personalityTop,
  visualTop,
  primaryProfile,
  secondaryProfile,
}) {
  const insights = [];

  if (personalityTop && visualTop) {
    if (personalityTop === visualTop) {
      insights.push(
        `Les deux tests convergent vers ${STYLE_LABELS[personalityTop]}.`
      );
    } else {
      insights.push(
        `Personnalité → ${STYLE_LABELS[personalityTop]} | Visuel → ${STYLE_LABELS[visualTop]}`
      );
    }
  }

  if (primaryProfile && secondaryProfile) {
    insights.push(
      `Style secondaire proche : ${secondaryProfile.name}`
    );
  }

  return insights;
}

/* ====================== */
/* MAIN */
/* ====================== */

export function getProfile({
  profileType = "Femme",
  personalityAnswers = {},
  visualAnswers = {},
}) {
  const personalityScores = computePersonalityScores(personalityAnswers);
  const visualScores = computeVisualScores(visualAnswers, profileType);
  const totalScores = computeTotalScores(personalityScores, visualScores);

  const personalityRanking = getSortedLetters(personalityScores);
  const visualRanking = getSortedLetters(visualScores);
  const totalRanking = getSortedLetters(totalScores);

  const primaryLetter = totalRanking[0] || null;
  const secondaryLetter = totalRanking[1] || null;

  const primaryProfile = primaryLetter
    ? getStyleByLetter(primaryLetter)
    : null;

  const secondaryProfile = secondaryLetter
    ? getStyleByLetter(secondaryLetter)
    : null;

  const personalityTop = personalityRanking[0] || null;
  const visualTop = visualRanking[0] || null;

  const confidence = buildConfidence({
    primaryLetter,
    secondaryLetter,
    totalScores,
    personalityTop,
    visualTop,
  });

  const ranking = buildRanking(
    totalScores,
    personalityScores,
    visualScores
  );

  return {
    profileType,

    profileLetter: primaryLetter,
    profileName: primaryProfile?.name || null,
    profile: primaryProfile,

    secondaryProfileLetter: secondaryLetter,
    secondaryProfileName: secondaryProfile?.name || null,
    secondaryProfile,

    confidenceLabel: confidence.confidenceLabel,
    confidenceScore: confidence.confidenceScore,
    secondaryConfidenceScore: secondaryLetter
      ? Math.max(35, confidence.confidenceScore - confidence.scoreGap * 12)
      : 0,

    scoreGap: confidence.scoreGap,
    coherenceTop: confidence.coherenceTop,

    personalityTopLetter: personalityTop,
    visualTopLetter: visualTop,

    personalityScores,
    visualScores,
    totalScores,

    personalityAnsweredCount: countAnsweredValues(personalityAnswers),
    visualAnsweredCount: countAnsweredValues(visualAnswers),

    ranking,
    expertInsights: buildExpertInsights({
      personalityTop,
      visualTop,
      primaryProfile,
      secondaryProfile,
    }),
  };
}