import { useMemo, useState } from "react";

const ACTIONS = [15, 10,5, -5, -10, -15];

function clamp(value) {
  return Math.max(0, Math.min(200, value));
}

const CONDITION_GUIDE = [
  {
    range: "150+",
    label: "Sangat Sehat",
    emoji: "🏆",
    meaning: "Tubuhmu berada di kondisi puncak. Energi, daya tahan, dan kebiasaan sehat sedang sangat baik.",
    suggestion: "Pertahankan pola makan, tidur cukup, olahraga teratur, dan jangan berlebihan agar kondisi tetap stabil.",
  },
  {
    range: "130–149",
    label: "Makin Sehat",
    emoji: "💪",
    meaning: "Tubuhmu menunjukkan peningkatan yang bagus. Stamina dan kondisi fisik mulai semakin kuat.",
    suggestion: "Lanjutkan kebiasaan baik. Tambahkan aktivitas ringan seperti jalan kaki, peregangan, atau olahraga singkat.",
  },
  {
    range: "110–129",
    label: "Sehat",
    emoji: "✨",
    meaning: "Tubuhmu dalam kondisi baik. Aktivitas harian bisa dilakukan dengan nyaman dan tubuh terasa lebih siap.",
    suggestion: "Jaga ritme sehat dengan minum air cukup, makan seimbang, dan istirahat yang teratur.",
  },
  {
    range: "91–109",
    label: "Normal",
    emoji: "🙂",
    meaning: "Tubuhmu berada di kondisi normal dan stabil, tetapi belum masuk kategori sehat optimal.",
    suggestion: "Mulai tingkatkan kebiasaan sehat sedikit demi sedikit, misalnya tidur lebih awal dan mengurangi makanan kurang sehat.",
  },
  {
    range: "61–90",
    label: "Mulai Tidak Sehat",
    emoji: "⚠️",
    meaning: "Tubuhmu mulai menunjukkan penurunan kondisi. Energi bisa menurun dan tubuh perlu perhatian lebih.",
    suggestion: "Kurangi kebiasaan buruk, perbanyak minum air, makan bergizi, dan beri tubuh waktu istirahat.",
  },
  {
    range: "51–60",
    label: "Makin Tidak Sehat",
    emoji: "🤒",
    meaning: "Tubuhmu berada di zona tidak sehat. Kondisi mulai lemah dan perlu segera diperbaiki.",
    suggestion: "Prioritaskan pemulihan: istirahat cukup, makan teratur, hindari aktivitas berlebihan, dan mulai pola hidup lebih sehat.",
  },
  {
    range: "0–50",
    label: "Sangat Tidak Sehat",
    emoji: "🚨",
    meaning: "Tubuhmu berada pada kondisi kritis dalam simulasi ini. Daya tahan sangat rendah dan butuh pemulihan besar.",
    suggestion: "Segera fokus pada pemulihan. Istirahat, konsumsi makanan bergizi, minum air cukup, dan hentikan kebiasaan yang menurunkan kondisi.",
  },
];

function getCondition(score) {
  if (score >= 150) {
    return {
      ...CONDITION_GUIDE[0],
      message: "Tubuh berada pada kondisi sangat sehat.",
      body: "#16a34a",
      skin: "#22c55e",
      face: "happy",
      crown: true,
    };
  }

  if (score >= 130) {
    return {
      ...CONDITION_GUIDE[1],
      message: "Tubuh semakin sehat dan bertenaga.",
      body: "#65a30d",
      skin: "#84cc16",
      face: "happy",
      spark: true,
    };
  }

  if (score >= 110) {
    return {
      ...CONDITION_GUIDE[2],
      message: "Tubuh sehat dan siap beraktivitas.",
      body: "#0f766e",
      skin: "#14b8a6",
      face: "smile",
      spark: true,
    };
  }

  if (score >= 91) {
    return {
      ...CONDITION_GUIDE[3],
      message: "Kondisi masih normal dan stabil.",
      body: "#2563eb",
      skin: "#60a5fa",
      face: "normal",
    };
  }

  if (score >= 61) {
    return {
      ...CONDITION_GUIDE[4],
      message: "Kondisi mulai menurun dan perlu perhatian.",
      body: "#d97706",
      skin: "#f59e0b",
      face: "sad",
      warning: true,
    };
  }

  if (score >= 51) {
    return {
      ...CONDITION_GUIDE[5],
      message: "Kondisi makin tidak sehat.",
      body: "#ea580c",
      skin: "#fb923c",
      face: "sad",
      warning: true,
    };
  }

  return {
    ...CONDITION_GUIDE[6],
    message: "Kondisi sangat tidak sehat dan kritis.",
    body: "#dc2626",
    skin: "#f87171",
    face: "sick",
    warning: true,
  };
}

function Face({ mood }) {
  if (mood === "happy") {
    return (
      <>
        <circle cx="82" cy="58" r="4" fill="#0f172a" />
        <circle cx="118" cy="58" r="4" fill="#0f172a" />
        <path d="M82 78 Q100 92 118 78" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    );
  }

  if (mood === "smile") {
    return (
      <>
        <circle cx="82" cy="58" r="4" fill="#0f172a" />
        <circle cx="118" cy="58" r="4" fill="#0f172a" />
        <path d="M86 78 Q100 86 114 78" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    );
  }

  if (mood === "sad") {
    return (
      <>
        <circle cx="82" cy="58" r="4" fill="#0f172a" />
        <circle cx="118" cy="58" r="4" fill="#0f172a" />
        <path d="M86 86 Q100 74 114 86" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    );
  }

  if (mood === "sick") {
    return (
      <>
        <path d="M76 58 L88 54" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <path d="M112 54 L124 58" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <path d="M86 88 Q100 72 114 88" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    );
  }

  return (
    <>
      <circle cx="82" cy="58" r="4" fill="#0f172a" />
      <circle cx="118" cy="58" r="4" fill="#0f172a" />
      <path d="M88 80 L112 80" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  );
}

function BodyAvatar({ score }) {
  const condition = getCondition(score);

  return (
    <div className="avatar-wrap">
      <div className="relative">
        {condition.crown && <div className="absolute left-1/2 top-[-14px] -translate-x-1/2 text-3xl">👑</div>}
        {condition.spark && (
          <>
            <div className="absolute left-[-4px] top-3 text-xl">✨</div>
            <div className="absolute right-[-4px] top-1 text-xl">✨</div>
          </>
        )}
        {condition.warning && (
          <div className="absolute left-1/2 top-[-8px] -translate-x-1/2 rounded-full bg-red-500/20 px-2 py-1 text-[9px] font-black text-red-100">
            !
          </div>
        )}

        <svg viewBox="0 0 200 300" className="body-svg" aria-hidden="true">
          <ellipse cx="100" cy="282" rx="48" ry="10" fill="rgba(0,0,0,0.25)" />
          <circle cx="100" cy="60" r="34" fill={condition.skin} />
          <rect x="72" y="98" width="56" height="88" rx="28" fill={condition.body} />
          <rect x="54" y="105" width="20" height="72" rx="10" fill={condition.skin} />
          <rect x="126" y="105" width="20" height="72" rx="10" fill={condition.skin} />
          <rect x="78" y="180" width="18" height="84" rx="9" fill={condition.body} />
          <rect x="104" y="180" width="18" height="84" rx="9" fill={condition.body} />

          <Face mood={condition.face} />

          {score >= 110 ? (
            <text x="100" y="151" textAnchor="middle" fontSize="22" fill="white">♥</text>
          ) : score <= 90 ? (
            <text x="100" y="151" textAnchor="middle" fontSize="24" fontWeight="900" fill="white">!</text>
          ) : (
            <text x="100" y="151" textAnchor="middle" fontSize="18" fill="white">•</text>
          )}
        </svg>
      </div>
    </div>
  );
}

function ScoreBar({ score }) {
  const percent = `${(clamp(score) / 200) * 100}%`;

  return (
    <div>
      <div className="score-bar-label">
        <span>0</span>
        <span>Skor Tubuh</span>
        <span>200</span>
      </div>
      <div className="score-bar-track">
        <div className="score-bar-fill" style={{ width: percent }} />
      </div>
    </div>
  );
}

function PlayerCard({ name, score, onUpdate, variant }) {
  const condition = getCondition(score);

  return (
    <section className={`player-card ${variant}`}>
      <div className="player-inner">
        <div className="player-main">
          <div>
            <div className="player-badge">{name}</div>

            <div className="score-row">
              <div className="score-number">{score}</div>
              <div className="condition-pill">
                <span>{condition.emoji}</span>
                <span>{condition.label}</span>
              </div>
            </div>

            <p className="condition-message">{condition.message}</p>
          </div>

          <BodyAvatar score={score} />
        </div>

        <div className="controls">
          <ScoreBar score={score} />

          <div className="action-grid">
            {ACTIONS.map((value) => {
              const positive = value > 0;

              return (
                <button
                  key={value}
                  onClick={() => onUpdate(value)}
                  className={`action-btn ${positive ? "plus" : "minus"}`}
                >
                  {positive ? `+${value}` : value}
                </button>
              );
            })}
          </div>

          <div className="rule-box">
            <strong>Rule:</strong> 110 sehat, 130 makin sehat, 150+ sangat sehat. 90 mulai tidak sehat, 60 makin tidak sehat, 50 ke bawah sangat tidak sehat.
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryModal({ scores, onClose, onReset }) {
  const p1 = getCondition(scores[0]);
  const p2 = getCondition(scores[1]);

  const winner =
    scores[0] === scores[1]
      ? "Hasil seri"
      : scores[0] > scores[1]
        ? "Player 1 unggul"
        : "Player 2 unggul";

  const average = Math.round((scores[0] + scores[1]) / 2);

  return (
    <div className="summary-backdrop">
      <div className="summary-card">
        <div className="summary-head">
          <div className="top-kicker">Laporan Ringkasan</div>
          <h2 className="mt-2 text-2xl font-black md:text-4xl">Hasil 2 Player</h2>
          <p className="mt-2 text-sm text-white/70">
            {winner}. Rata-rata poin: <strong className="text-white">{average}</strong>
          </p>
        </div>

        <div className="summary-grid">
          <div className="summary-box">
            <div className="text-lg font-black">Player 1</div>
            <div className="mt-2 text-5xl font-black">{scores[0]}</div>
            <div className="condition-pill mt-3">{p1.emoji} {p1.label}</div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <div className="font-black text-white">Arti kondisi</div>
                <p className="mt-1 text-white/70">{p1.meaning}</p>
              </div>

              <div>
                <div className="font-black text-emerald-200">Saran</div>
                <p className="mt-1 text-white/70">{p1.suggestion}</p>
              </div>
            </div>
          </div>

          <div className="summary-box">
            <div className="text-lg font-black">Player 2</div>
            <div className="mt-2 text-5xl font-black">{scores[1]}</div>
            <div className="condition-pill mt-3">{p2.emoji} {p2.label}</div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <div className="font-black text-white">Arti kondisi</div>
                <p className="mt-1 text-white/70">{p2.meaning}</p>
              </div>

              <div>
                <div className="font-black text-emerald-200">Saran</div>
                <p className="mt-1 text-white/70">{p2.suggestion}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="summary-actions">
          <button onClick={onClose} className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 font-bold text-white">
            Kembali
          </button>
          <button onClick={onReset} className="rounded-2xl bg-emerald-500 px-5 py-3 font-bold text-slate-950">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [scores, setScores] = useState([100, 100]);
  const [showSummary, setShowSummary] = useState(false);

  const average = useMemo(() => Math.round((scores[0] + scores[1]) / 2), [scores]);

  function updatePlayer(index, delta) {
    setScores((current) => current.map((score, i) => (i === index ? clamp(score + delta) : score)));
  }

  function resetGame() {
    setScores([100, 100]);
    setShowSummary(false);
  }

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <div>
            <div className="top-kicker">Body Condition Battle</div>
            <div className="top-info">Rata-rata poin: {average}</div>
          </div>

          <button className="finish-btn" onClick={() => setShowSummary(true)}>
            Finish
          </button>
        </div>
      </header>

      <div className="game-board">
        <PlayerCard name="Player 1" variant="p1" score={scores[0]} onUpdate={(delta) => updatePlayer(0, delta)} />
        <PlayerCard name="Player 2" variant="p2" score={scores[1]} onUpdate={(delta) => updatePlayer(1, delta)} />
      </div>

      {showSummary && <SummaryModal scores={scores} onClose={() => setShowSummary(false)} onReset={resetGame} />}
    </main>
  );
}
