"use client";

import React, { useMemo, useState } from "react";
import {
  PROFILE_OPTIONS,
  PERSONALITY_QUESTIONS,
  VISUAL_SERIES,
  STYLES,
} from "./data";
import { getProfile } from "./matchProfile";

/* ====================== */
/* Styles */
/* ====================== */
const pageContainerStyle = {
  padding: 30,
  maxWidth: 1280,
  margin: "0 auto",
  background: "#F8F4F2",
};

const cardStyle = {
  background: "#ffffff",
  border: "1px solid #E7DFDC",
  borderRadius: 20,
  padding: 20,
  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
};

const darkCardStyle = {
  ...cardStyle,
  background: "#1F1F1F",
  color: "#ffffff",
  border: "none",
};

const buttonStyle = (active) => ({
  border: active ? "2px solid #D4B06A" : "1px solid #ddd",
  background: active ? "#D8B7B1" : "#ffffff",
  color: "#111827",
  borderRadius: 12,
  padding: "10px 12px",
  cursor: "pointer",
  fontWeight: 600,
  width: "100%",
  textAlign: "left",
});

const smallButtonStyle = (active) => ({
  border: active ? "2px solid #D4B06A" : "1px solid #ddd",
  background: active ? "#111827" : "#ffffff",
  color: active ? "#ffffff" : "#111827",
  borderRadius: 12,
  padding: "10px 12px",
  cursor: "pointer",
  fontWeight: 700,
  width: "100%",
});

const tabButtonStyle = (active) => ({
  border: active ? "2px solid #D4B06A" : "1px solid #ddd",
  background: active ? "#111827" : "#ffffff",
  color: active ? "#ffffff" : "#111827",
  borderRadius: 14,
  padding: "10px 16px",
  cursor: "pointer",
  fontWeight: 700,
});

const printButtonStyle = {
  border: "1px solid #D4B06A",
  background: "#ffffff",
  color: "#111827",
  borderRadius: 12,
  padding: "10px 14px",
  cursor: "pointer",
  fontWeight: 600,
};

/* ====================== */
/* Helpers */
/* ====================== */
function safeText(value, fallback = "-") {
  if (value === undefined || value === null || value === "") return fallback;
  return value;
}

function ProgressBar({ progress }) {
  const safeProgress = Number.isFinite(progress) ? progress : 0;

  return (
    <div
      style={{
        width: "100%",
        height: 10,
        background: "#e5e7eb",
        borderRadius: 999,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${safeProgress}%`,
          height: "100%",
          background: "#f59e0b",
        }}
      />
    </div>
  );
}

function ResultMetricCard({ label, value, dark = false }) {
  return (
    <div
      style={{
        border: dark
          ? "1px solid rgba(255,255,255,0.15)"
          : "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 12,
        background: dark ? "rgba(255,255,255,0.06)" : "#ffffff",
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: dark ? "rgba(255,255,255,0.7)" : "#64748b",
        }}
      >
        {label}
      </div>
      <div style={{ fontWeight: 700, marginTop: 4 }}>{safeText(value)}</div>
    </div>
  );
}

function RankingItem({ item, index }) {
  return (
    <div
      style={{
        padding: 12,
        borderRadius: 12,
        border: "1px solid #e5e7eb",
        background: index === 0 ? "#eff6ff" : "#ffffff",
      }}
    >
      <div style={{ fontWeight: 700 }}>
        #{index + 1} — {safeText(item?.name)}
      </div>
      <div style={{ marginTop: 6, color: "#475569" }}>
        Total : <strong>{safeText(item?.score, 0)}</strong> | Personnalité :{" "}
        <strong>{safeText(item?.personalityScore, 0)}</strong> | Visuel :{" "}
        <strong>{safeText(item?.visualScore, 0)}</strong>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div style={{ marginBottom: 16 }}>
  <div
    style={{
      fontSize: 13,
      fontWeight: 600,
      color: "#D4B06A",
      letterSpacing: 0.3,
      marginBottom: 6,
    }}
  >
    {label}
  </div>

  <div
    style={{
      lineHeight: 1.7,
      fontSize: 15,
      color: "#374151",
    }}
  >
    {safeText(value)}
  </div>
</div>
  );
}

function buildPremiumPitch(profile, clientName, profileType) {
  if (!profile) return "";

  return `${clientName}, votre test ${profileType.toLowerCase()} révèle une dominante ${profile.name.toLowerCase()}. ${profile.description} Cette tendance exprime généralement ${profile.impact.toLowerCase()}`;
}
function buildCoherenceInsight(result) {
  if (!result) return "";

  const { coherenceTop, scoreGap, confidenceScore } = result;

  // cas 1 : cohérence forte + profil clair
  if (coherenceTop === true && scoreGap >= 2) {
    return "Les résultats du test personnalité et du test visuel convergent fortement. Votre style est affirmé et cohérent, ce qui renforce considérablement l’impact de votre image.";
  }

  // cas 2 : cohérence mais profil équilibré
  if (coherenceTop === true && scoreGap <= 1) {
    return "Les deux tests convergent, mais plusieurs influences stylistiques coexistent. Votre image est équilibrée entre plusieurs registres, ce qui offre une belle flexibilité.";
  }

  // cas 3 : incohérence
  if (coherenceTop === false) {
    return "Un léger écart apparaît entre votre expression visuelle et votre personnalité. Cela indique un potentiel d’alignement pour renforcer la cohérence globale de votre image.";
  }

  return "Les données actuelles ne permettent pas une lecture complète de la cohérence.";
}
function buildDemoPersonalityAnswers(profileType, questions) {
  const presets = {
    Femme: [1, 7, 14, 18, 21, 29, 37, 39, 45, 51, 57, 65, 71],
    Homme: [1, 4, 10, 18, 23, 30, 33, 40, 45, 53, 58, 64, 70, 77],
  };

  const source = presets[profileType] || [];
  const answers = {};

  questions.forEach((q, index) => {
    answers[q.id] = source[index] ?? q.options?.[0]?.number ?? null;
  });

  return answers;
}

function buildDemoVisualAnswers(series) {
  const pattern = [4, 4, 6, 2, 1, 1, 2, 3, 5, 1, 5, 2, 1, 3, 2, 4, 1, 3, 2, 4, 1, 2, 3, 4, 2, 1, 4, 5, 3];
  const answers = {};

  series.forEach((serie, index) => {
    const rawChoice = pattern[index % pattern.length];
    const safeChoice = Math.min(6, Math.max(1, rawChoice));
    answers[serie.id] = safeChoice;
  });

  return answers;
}
/* ====================== */
/* Page */
/* ====================== */
export default function Page() {
  const [tab, setTab] = useState("diagnostic");
  const [profileType, setProfileType] = useState("Femme");

  const [prenom, setPrenom] = useState("Marina");
  const [nom, setNom] = useState("");
  const [dateDiagnostic, setDateDiagnostic] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [phone, setPhone] = useState("06 00 00 00 00");
  const [email, setEmail] = useState("contact@bymarinea.fr");
  const [address, setAddress] = useState(
    "12 rue Exemple, 63000 Clermont-Ferrand"
  );

  const [personalityAnswers, setPersonalityAnswers] = useState({});
  const [visualAnswers, setVisualAnswers] = useState({});

  const questions = useMemo(
    () => PERSONALITY_QUESTIONS[profileType] || [],
    [profileType]
  );

  const visualSeries = useMemo(
    () => VISUAL_SERIES[profileType] || [],
    [profileType]
  );

  const result = useMemo(
    () =>
      getProfile({
        profileType,
        personalityAnswers,
        visualAnswers,
      }),
    [profileType, personalityAnswers, visualAnswers]
  );

  const profile = result?.profile || null;
  const secondaryProfile = result?.secondaryProfile || null;

  const clientFullName = `${prenom} ${nom}`.trim() || prenom;
  const pitch = profile?.pitch || "";
  const secondaryPitch = secondaryProfile?.pitch || "";
  const coherenceInsight = buildCoherenceInsight(result);

  const totalExpected = questions.length + visualSeries.length;
const answered =
  (result?.personalityAnsweredCount || 0) +
  (result?.visualAnsweredCount || 0);
const progress =
  totalExpected > 0 ? Math.round((answered / totalExpected) * 100) : 0;

const remaining = Math.max(0, totalExpected - answered);
const isComplete = remaining === 0;

  const setPersonalityAnswer = (questionId, selectedNumber) => {
    setPersonalityAnswers((prev) => ({
      ...prev,
      [questionId]: selectedNumber,
    }));
  };

  const setVisualAnswer = (seriesId, selectedImage) => {
    setVisualAnswers((prev) => ({
      ...prev,
      [seriesId]: selectedImage,
    }));
  };

  const resetAll = () => {
    setPersonalityAnswers({});
    setVisualAnswers({});
    setTab("diagnostic");
  };
  const loadDemo = () => {
    const demoPersonality = buildDemoPersonalityAnswers(profileType, questions);
    const demoVisual = buildDemoVisualAnswers(visualSeries);
  
    setPersonalityAnswers(demoPersonality);
    setVisualAnswers(demoVisual);
    setTab("resultat");
  };
  

  return (
    <>
      <style jsx global>{`
        .print-only {
          display: none;
        }
        .screen-only {
          display: block;
        }
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print-only {
            display: block !important;
          }
          .screen-only {
            display: none !important;
          }
          .no-break {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .cover-page {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 90vh;
            page-break-after: always;
          }
          body * {
            visibility: hidden !important;
          }
          #pdf-print,
          #pdf-print * {
            visibility: visible !important;
          }
          #pdf-print {
            position: static !important;
            width: 100% !important;
            display: block !important;
          }
          #pdf-print .print-section {
            display: block !important;
            break-inside: avoid;
            page-break-inside: avoid;
            margin-bottom: 24px;
          }
          @page {
            size: A4;
            margin: 15mm;
          }
        }
      `}</style>

      <div style={pageContainerStyle}>
        {/* HEADER */}
        <div
          className="screen-only"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 15,
            marginBottom: 20,
          }}
        >
          <img src="/logo.png" alt="By Marinea" style={{ height: 80 }} />
          <div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>By Marinea</div>
            <div style={{ fontSize: 14, opacity: 0.7 }}>
              Diagnostic style & personnalité
            </div>
          </div>
        </div>

        {/* TOP BAR */}
        <div
          className="screen-only"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 20,
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              alignItems: "start",
            }}
          >
            <div style={{ display: "grid", gap: 10 }}>
              <div>
                <label
                  style={{ display: "block", marginBottom: 6, color: "#64748b" }}
                >
                  Prénom
                </label>
                <input
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              </div>
              <div>
                <label
                  style={{ display: "block", marginBottom: 6, color: "#64748b" }}
                >
                  Nom
                </label>
                <input
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              </div>
              <div>
                <label
                  style={{ display: "block", marginBottom: 6, color: "#64748b" }}
                >
                  Date
                </label>
                <input
                  type="date"
                  value={dateDiagnostic}
                  onChange={(e) => setDateDiagnostic(e.target.value)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gap: 10 }}>
              <div>
                <label
                  style={{ display: "block", marginBottom: 6, color: "#64748b" }}
                >
                  Téléphone
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              </div>
              <div>
                <label
                  style={{ display: "block", marginBottom: 6, color: "#64748b" }}
                >
                  Email
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              </div>
              <div>
                <label
                  style={{ display: "block", marginBottom: 6, color: "#64748b" }}
                >
                  Adresse
                </label>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            {["diagnostic", "resultat", "secondaire", "expert", "styles"].map(
              (t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={tabButtonStyle(tab === t)}
                >
                  {t}
                </button>
              )
            )}
          </div>
        </div>

        {/* PROFILE TYPE */}
        <div className="screen-only" style={{ marginBottom: 20 }}>
          <div style={{ ...cardStyle, padding: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>
              Type de profil
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2,1fr)",
                gap: 10,
                maxWidth: 300,
              }}
            >
              {PROFILE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  style={smallButtonStyle(profileType === option.value)}
                  onClick={() => {
                    setProfileType(option.value);
                    setPersonalityAnswers({});
                    setVisualAnswers({});
                    setTab("diagnostic");
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Progression + actions */}
        <div className="screen-only" style={{ marginBottom: 20 }}>
  <div
    style={{
      ...cardStyle,
      padding: 16,
      display: "grid",
      gap: 12,
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 16 }}>
        Progression du diagnostic
      </div>

      <div
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: isComplete ? "#166534" : "#92400e",
        }}
      >
        {answered}/{totalExpected} complété{answered > 1 ? "s" : ""}
      </div>
    </div>

    <ProgressBar progress={progress} />

    <div
      style={{
        fontSize: 14,
        color: "#64748b",
        lineHeight: 1.5,
      }}
    >
      {isComplete
        ? "Le questionnaire est complet. Vous pouvez consulter le résultat, l’analyse secondaire et l’expert."
        : `Il reste ${remaining} élément${remaining > 1 ? "s" : ""} à compléter.`}
    </div>

    <div
      style={{
        display: "flex",
        gap: 10,
        marginTop: 4,
        flexWrap: "wrap",
      }}
    >
      <button
        onClick={loadDemo}
        style={{
          border: "1px solid #d1d5db",
          background: "#ffffff",
          color: "#111827",
          borderRadius: 12,
          padding: "10px 14px",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Charger un exemple complet
      </button>

      <button
        onClick={resetAll}
        style={{
          border: "1px solid #d1d5db",
          background: "#ffffff",
          color: "#111827",
          borderRadius: 12,
          padding: "10px 14px",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Réinitialiser
      </button>

      <button onClick={() => window.print()} style={printButtonStyle}>
        🖨️ Export PDF
      </button>
    </div>
  </div>
</div>

        {/* DIAGNOSTIC */}
        {tab === "diagnostic" && (
          <div
            className="screen-only"
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
          >
            <div style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Test personnalité</h2>

              {questions.map((q) => (
                <div key={q.id} style={{ marginBottom: 20 }}>
                  <div
  style={{
    fontWeight: 700,
    marginBottom: 10,
    color: "#D4B06A",
    fontSize: 16,
    letterSpacing: 0.3,
  }}
>
  {q.id}. {q.question}
</div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2,1fr)",
                      gap: 10,
                    }}
                  >
                    {q.options.map((opt) => (
  <button
    key={opt.number}
    style={buttonStyle(personalityAnswers[q.id] === opt.number)}
    onClick={() => setPersonalityAnswer(q.id, opt.number)}
  >
    <div style={{ fontWeight: 500 }}>
      {opt.label}
    </div>
  </button>
))}
                  </div>
                </div>
              ))}
            </div>

            <div style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Test visuel</h2>
              <p style={{ color: "#64748b", marginTop: 0 }}>
                Chaque série est représentée par les choix Image 1 à Image 6.
              </p>

              {visualSeries.map((serie) => (
                <div key={serie.id} style={{ marginBottom: 20 }}>
                  <div style={{ fontWeight: 700, marginBottom: 10 }}>
                    {serie.title}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(6,1fr)",
                      gap: 10,
                    }}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <button
                        key={n}
                        style={smallButtonStyle(visualAnswers[serie.id] === n)}
                        onClick={() => setVisualAnswer(serie.id, n)}
                      >
                        Image {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESULTAT PRINCIPAL */}
        {tab === "resultat" && profile && (
          <div
            className="screen-only"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
          >
            <div
              className="no-break"
              style={{
                ...darkCardStyle,
                borderTop: "4px solid #D4B06A",
              }}
            >
              <div style={{ marginBottom: 10, fontSize: 14, opacity: 0.8 }}>
                {prenom}
                {nom ? ` ${nom}` : ""} —{" "}
                {new Date(dateDiagnostic).toLocaleDateString("fr-FR")}
              </div>

              <h2 style={{ color: "#D4B06A", letterSpacing: 1 }}>
                {profile.name}
              </h2>

              <div style={{ marginTop: 20, lineHeight: 1.7 }}>
                <h3 style={{ marginBottom: 10 }}>Pitch By Marinea</h3>
                <p style={{ margin: 0 }}>{pitch}</p>
              </div>

              <div style={{ marginTop: 20 }}>
                <h3 style={{ marginBottom: 10 }}>Lecture dominante</h3>
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
                  <li>
                    <strong>Impact :</strong> {safeText(profile.impact)}
                  </li>
                  <li>
                    <strong>Atouts :</strong> {safeText(profile.strengths)}
                  </li>
                  <li>
                    <strong>Vigilance :</strong> {safeText(profile.vigilance)}
                  </li>
                  <li>
                    <strong>Conseil image :</strong> {safeText(profile.advice)}
                  </li>
                </ul>
              </div>

              <div style={{ marginTop: 20 }}>
                <strong>Confiance :</strong> {result.confidenceLabel} (
                {result.confidenceScore}%)
              </div>

              {secondaryProfile && (
                <div style={{ marginTop: 6 }}>
                  <strong>Profil secondaire :</strong> {secondaryProfile.name}
                </div>
              )}

              <div
                style={{
                  marginTop: 20,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                <ResultMetricCard
                  dark
                  label="Score personnalité"
                  value={result.personalityScores?.[result.profileLetter] || 0}
                />
                <ResultMetricCard
                  dark
                  label="Score visuel"
                  value={result.visualScores?.[result.profileLetter] || 0}
                />
              </div>

              <div
                style={{
                  marginTop: 10,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                <ResultMetricCard
                  dark
                  label="Score total"
                  value={result.totalScores?.[result.profileLetter] || 0}
                />
                <div
  style={{
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    background: "rgba(255,255,255,0.04)",
  }}
>
  <div
    style={{
      fontSize: 14,
      fontWeight: 700,
      color: "#D4B06A",
      marginBottom: 8,
    }}
  >
    Lecture experte de la cohérence
  </div>

  <div
    style={{
      fontSize: 15,
      lineHeight: 1.7,
      color: "#E5E7EB",
    }}
  >
    {coherenceInsight}
  </div>
</div>
              </div>

              <div style={{ marginTop: 30, fontSize: 11, opacity: 0.5 }}>
                Diagnostic réalisé par By Marinea
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>Lecture détaillée</h3>

              <DetailRow label="Description" value={profile.description} />
              <DetailRow label="Impact au quotidien" value={profile.impact} />
              <DetailRow label="Atouts clés" value={profile.strengths} />
              <DetailRow label="À équilibrer" value={profile.vigilance} />
              <DetailRow
                label="Préférences vêtements"
                value={profile.clothing}
              />
              <DetailRow label="Préférences couleurs" value={profile.colors} />
              <DetailRow label="Préférences coiffure" value={profile.hair} />
              <DetailRow
                label="Préférences accessoires"
                value={profile.accessories}
              />
              <DetailRow
                label="Préférences penderie"
                value={profile.wardrobe}
              />
              <DetailRow label="Attention" value={profile.warning} />
              <DetailRow
                label="Couturiers et boutiques"
                value={profile.brands}
              />
            </div>
          </div>
        )}

        {/* RESULTAT SECONDAIRE */}
        {tab === "secondaire" && secondaryProfile && (
          <div
            className="screen-only"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
          >
            <div
              className="no-break"
              style={{
                ...darkCardStyle,
                borderTop: "4px solid #D4B06A",
              }}
            >
              <div style={{ marginBottom: 10, fontSize: 14, opacity: 0.8 }}>
                {prenom}
                {nom ? ` ${nom}` : ""} —{" "}
                {new Date(dateDiagnostic).toLocaleDateString("fr-FR")}
              </div>

              <h2 style={{ color: "#D4B06A", letterSpacing: 1 }}>
                {secondaryProfile.name}
              </h2>

              <div style={{ marginTop: 6, opacity: 0.7 }}>
                Alternative proche du profil principal
              </div>

              <div style={{ marginTop: 20, lineHeight: 1.7 }}>
                <h3 style={{ marginBottom: 10 }}>Pitch By Marinea</h3>
                <p style={{ margin: 0 }}>{secondaryPitch}</p>
              </div>

              <div style={{ marginTop: 20 }}>
                <h3 style={{ marginBottom: 10 }}>Lecture secondaire</h3>
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
                  <li>
                    <strong>Impact :</strong> {safeText(secondaryProfile.impact)}
                  </li>
                  <li>
                    <strong>Atouts :</strong>{" "}
                    {safeText(secondaryProfile.strengths)}
                  </li>
                  <li>
                    <strong>Vigilance :</strong>{" "}
                    {safeText(secondaryProfile.vigilance)}
                  </li>
                  <li>
                    <strong>Conseil image :</strong>{" "}
                    {safeText(secondaryProfile.advice)}
                  </li>
                </ul>
              </div>

              <div style={{ marginTop: 20 }}>
                <strong>Confiance secondaire :</strong>{" "}
                {result.secondaryConfidenceScore}%
              </div>

              <div style={{ marginTop: 6 }}>
                <strong>Profil principal :</strong> {profile?.name || "-"}
              </div>

              <div
                style={{
                  marginTop: 20,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                <ResultMetricCard
                  dark
                  label="Score personnalité"
                  value={
                    result.personalityScores?.[result.secondaryProfileLetter] || 0
                  }
                />
                <ResultMetricCard
                  dark
                  label="Score visuel"
                  value={result.visualScores?.[result.secondaryProfileLetter] || 0}
                />
              </div>

              <div
                style={{
                  marginTop: 10,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                <ResultMetricCard
                  dark
                  label="Score total"
                  value={result.totalScores?.[result.secondaryProfileLetter] || 0}
                />
               
              </div>

              <div style={{ marginTop: 30, fontSize: 11, opacity: 0.5 }}>
                Diagnostic réalisé par By Marinea
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>Lecture détaillée secondaire</h3>

              <DetailRow label="Description" value={secondaryProfile.description} />
              <DetailRow
                label="Impact au quotidien"
                value={secondaryProfile.impact}
              />
              <DetailRow label="Atouts clés" value={secondaryProfile.strengths} />
              <DetailRow
                label="À équilibrer"
                value={secondaryProfile.vigilance}
              />
              <DetailRow
                label="Préférences vêtements"
                value={secondaryProfile.clothing}
              />
              <DetailRow
                label="Préférences couleurs"
                value={secondaryProfile.colors}
              />
              <DetailRow
                label="Préférences coiffure"
                value={secondaryProfile.hair}
              />
              <DetailRow
                label="Préférences accessoires"
                value={secondaryProfile.accessories}
              />
              <DetailRow
                label="Préférences penderie"
                value={secondaryProfile.wardrobe}
              />
              <DetailRow label="Attention" value={secondaryProfile.warning} />
              <DetailRow
                label="Couturiers et boutiques"
                value={secondaryProfile.brands}
              />
            </div>
          </div>
        )}

        {/* EXPERT */}
        {tab === "expert" && (
          <div
            className="screen-only"
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
          >
            <div style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Synthèse des scores</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: 10,
                }}
              >
                <ResultMetricCard
                  label="Questions personnalité répondues"
                  value={result.personalityAnsweredCount}
                />
                <ResultMetricCard
                  label="Séries visuelles répondues"
                  value={result.visualAnsweredCount}
                />
                <ResultMetricCard
                  label="Confiance globale"
                  value={`${result.confidenceScore}%`}
                />
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Classement des styles</h2>
              <div style={{ display: "grid", gap: 10 }}>
                {(result.ranking || []).map((item, index) => (
                  <RankingItem key={item.letter} item={item} index={index} />
                ))}
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Lecture experte</h2>

              {(result.expertInsights || []).length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
                  {result.expertInsights.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              ) : (
                <div>Aucune lecture experte disponible.</div>
              )}
            </div>

            <div style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Détail par style</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2,1fr)",
                  gap: 12,
                }}
              >
                {STYLES.map((style) => (
                  <div
                    key={style.letter}
                    style={{
                      border: "1px solid #e5e7eb",
                      borderRadius: 14,
                      padding: 14,
                      background: "#ffffff",
                    }}
                  >
                    <div style={{ fontWeight: 700 }}>
                      {style.name} ({style.letter})
                    </div>
                    <div style={{ marginTop: 8, color: "#475569" }}>
                      Personnalité :{" "}
                      <strong>{result.personalityScores?.[style.letter] || 0}</strong>
                    </div>
                    <div style={{ color: "#475569" }}>
                      Visuel :{" "}
                      <strong>{result.visualScores?.[style.letter] || 0}</strong>
                    </div>
                    <div style={{ color: "#475569" }}>
                      Total : <strong>{result.totalScores?.[style.letter] || 0}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STYLES */}
        {tab === "styles" && (
          <div
            className="screen-only"
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
          >
            <h2 style={{ marginTop: 0 }}>Référentiel des styles</h2>

            {STYLES.map((style) => (
              <div key={style.letter} style={cardStyle}>
                <h3 style={{ marginTop: 0 }}>
                  {style.name} ({style.letter})
                </h3>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 20,
                  }}
                >
                  <div>
                    <DetailRow label="Description" value={style.description} />
                    <DetailRow label="Impact" value={style.impact} />
                    <DetailRow label="Atouts" value={style.strengths} />
                    <DetailRow label="Vigilance" value={style.vigilance} />
                    <DetailRow label="Conseil image" value={style.advice} />
                  </div>

                  <div>
                    <DetailRow
                      label="Préférences vêtements"
                      value={style.clothing}
                    />
                    <DetailRow
                      label="Préférences couleurs"
                      value={style.colors}
                    />
                    <DetailRow label="Préférences coiffure" value={style.hair} />
                    <DetailRow
                      label="Préférences accessoires"
                      value={style.accessories}
                    />
                    <DetailRow
                      label="Préférences penderie"
                      value={style.wardrobe}
                    />
                    <DetailRow label="Attention" value={style.warning} />
                    <DetailRow
                      label="Couturiers et boutiques"
                      value={style.brands}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* VERSION PRINT */}
        <div id="pdf-print" className="print-only">
          <div className="print-section cover-page">
            <div style={{ textAlign: "center" }}>
              <img
                src="/logo.png"
                alt="By Marinea"
                style={{ height: 120, marginBottom: 20 }}
              />
              <div style={{ fontSize: 36, fontWeight: 700 }}>By Marinea</div>
              <div style={{ fontSize: 16, opacity: 0.7, marginTop: 10 }}>
                Diagnostic style & personnalité
              </div>
              <div style={{ marginTop: 30, fontSize: 16, fontWeight: 600 }}>
                {prenom} {nom}
              </div>
              <div style={{ marginTop: 5, fontSize: 12, opacity: 0.7 }}>
                {new Date(dateDiagnostic).toLocaleDateString("fr-FR")}
              </div>
              <div style={{ marginTop: 30, fontSize: 13, lineHeight: 1.7 }}>
                <div>📞 {phone}</div>
                <div>📧 {email}</div>
                <div>📍 {address}</div>
              </div>
            </div>
          </div>

          <div className="print-section" style={cardStyle}>
            <h2>Résumé du diagnostic</h2>
            <DetailRow label="Profil principal" value={profile?.name} />
            <DetailRow label="Profil secondaire" value={secondaryProfile?.name} />
            <DetailRow
              label="Confiance"
              value={`${result.confidenceLabel} (${result.confidenceScore}%)`}
            />
            <DetailRow label="Pitch principal" value={pitch} />
          </div>

          {profile && (
            <div className="print-section" style={cardStyle}>
              <h2>Lecture détaillée — {profile.name}</h2>
              <DetailRow label="Description" value={profile.description} />
              <DetailRow label="Impact au quotidien" value={profile.impact} />
              <DetailRow label="Atouts clés" value={profile.strengths} />
              <DetailRow label="À équilibrer" value={profile.vigilance} />
              <DetailRow
                label="Préférences vêtements"
                value={profile.clothing}
              />
              <DetailRow label="Préférences couleurs" value={profile.colors} />
              <DetailRow label="Préférences coiffure" value={profile.hair} />
              <DetailRow
                label="Préférences accessoires"
                value={profile.accessories}
              />
              <DetailRow
                label="Préférences penderie"
                value={profile.wardrobe}
              />
              <DetailRow label="Attention" value={profile.warning} />
              <DetailRow
                label="Couturiers et boutiques"
                value={profile.brands}
              />
            </div>
          )}

          <div className="print-section" style={cardStyle}>
            <h2>Classement des styles</h2>
            {(result.ranking || []).map((item, index) => (
              <div key={item.letter} style={{ marginBottom: 10 }}>
                #{index + 1} — {item.name} : {item.score}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}