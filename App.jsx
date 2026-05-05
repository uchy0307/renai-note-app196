import React, { useState, useMemo } from "react";
/**
 * 恋愛Note 200本シリーズ - app196
 * テーマ: 感情ジャーナル習慣化サポート
 * カテゴリ: self-love
 * δ方式 (delta method) / API呼び出しゼロ / 永久動作
 */
const QUESTIONS = [{"text": "【感情ジャーナル習慣化サポート】Q1: この場面、自分らしいと感じる？", "options": [{"label": "とてもそう思う", "value": 5}, {"label": "そう思う", "value": 4}, {"label": "どちらでもない", "value": 3}, {"label": "あまり思わない", "value": 2}, {"label": "思わない", "value": 1}]}, {"text": "【感情ジャーナル習慣化サポート】Q2: 相手にどこまで本音を出せる？", "options": [{"label": "全部見せる", "value": 5}, {"label": "8割見せる", "value": 4}, {"label": "半分くらい", "value": 3}, {"label": "上澄みだけ", "value": 2}, {"label": "ほぼ見せない", "value": 1}]}, {"text": "【感情ジャーナル習慣化サポート】Q3: 関係に求めるのは安心？刺激？", "options": [{"label": "安心100%", "value": 5}, {"label": "安心寄り", "value": 4}, {"label": "半々", "value": 3}, {"label": "刺激寄り", "value": 2}, {"label": "刺激100%", "value": 1}]}, {"text": "【感情ジャーナル習慣化サポート】Q4: ペースは自分主導？相手主導？", "options": [{"label": "完全に自分", "value": 5}, {"label": "やや自分", "value": 4}, {"label": "半々", "value": 3}, {"label": "やや相手", "value": 2}, {"label": "完全に相手", "value": 1}]}, {"text": "【感情ジャーナル習慣化サポート】Q5: 感情を言葉にする頻度は？", "options": [{"label": "毎日", "value": 5}, {"label": "週数回", "value": 4}, {"label": "月数回", "value": 3}, {"label": "年数回", "value": 2}, {"label": "ほぼない", "value": 1}]}, {"text": "【感情ジャーナル習慣化サポート】Q6: 相手の沈黙をどう受け取る？", "options": [{"label": "平気", "value": 5}, {"label": "やや気になる", "value": 4}, {"label": "普通", "value": 3}, {"label": "不安", "value": 2}, {"label": "とても不安", "value": 1}]}, {"text": "【感情ジャーナル習慣化サポート】Q7: 自分から連絡する割合は？", "options": [{"label": "9割以上", "value": 5}, {"label": "7割", "value": 4}, {"label": "半々", "value": 3}, {"label": "3割", "value": 2}, {"label": "1割未満", "value": 1}]}];
const RESULT_LABELS = ["感情ジャーナル習慣化サポート - 自分軸完成型", "感情ジャーナル習慣化サポート - 成長中型", "感情ジャーナル習慣化サポート - 発見型", "感情ジャーナル習慣化サポート - 受容型", "感情ジャーナル習慣化サポート - 宣言型"];
const seedHash = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
  return h;
};
const STORAGE_KEY = "renai-note-app196-result";
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch(e) {} };
export default function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [name, setName] = useState("");
  const total = QUESTIONS.length;
  const result = useMemo(() => {
    if (answers.length < total) return null;
    const sum = answers.reduce((a, b) => a + b, 0);
    const avg = sum / answers.length;
    const seed = seedHash((name || "anonymous") + ":" + answers.join(","));
    const idx = (Math.floor(avg * 10) + (seed % 3)) % RESULT_LABELS.length;
    const out = { score: Math.round(avg * 20), label: RESULT_LABELS[idx], seed, appId: "app196", title: "感情ジャーナル習慣化サポート", category: "self-love", answers, name, ts: Date.now() };
    safeSet(STORAGE_KEY, JSON.stringify(out));
    return out;
  }, [answers, name, total]);
  const select = (v) => { const next = [...answers, v]; setAnswers(next); if (next.length < total) setStep(step + 1); else setStep(total); };
  const reset = () => { setStep(0); setAnswers([]); };
  if (step === 0 && answers.length === 0) {
    return (
      <div style={wrap}>
        <h1 style={title}>感情ジャーナル習慣化サポート</h1>
        <p style={lead}>恋愛Note 200本シリーズ / app196</p>
        <p style={lead}>自分との関係を育てる「感情ジャーナル習慣化サポート」。恋愛体質は自己受容から始まります。</p>
        <input style={input} placeholder="ニックネーム（任意）" value={name} onChange={(e) => setName(e.target.value)} />
        <button style={btnPrimary} onClick={() => setStep(1)}>始める</button>
        <p style={footer}>happyhappy ルール準拠 / API呼び出しゼロ・完全ローカル動作</p>
      </div>
    );
  }
  if (step <= total && answers.length < total) {
    const q = QUESTIONS[answers.length];
    return (
      <div style={wrap}>
        <h2 style={progress}>{`Q${answers.length + 1} / ${total}`}</h2>
        <p style={question}>{q.text}</p>
        <div style={choices}>
          {q.options.map((opt, i) => (<button key={i} style={btnChoice} onClick={() => select(opt.value)}>{opt.label}</button>))}
        </div>
        <button style={btnGhost} onClick={reset}>最初に戻る</button>
      </div>
    );
  }
  return (
    <div style={wrap}>
      <h1 style={title}>診断結果</h1>
      <p style={lead}>{name ? name + " さんの結果" : "あなたの結果"}</p>
      <div style={resultCard}>
        <div style={resultLabel}>{result?.label}</div>
        <div style={resultScore}>スコア: {result?.score} / 100</div>
      </div>
      <p style={lead}>結果は localStorage に保存され、app000「恋愛人格分析」で横断分析できます。</p>
      <button style={btnPrimary} onClick={reset}>もう一度診断する</button>
      <p style={footer}>happyhappy / 恋愛Note 200本 / app196</p>
    </div>
  );
}
const wrap = { maxWidth: 560, margin: "0 auto", padding: 24, fontFamily: "system-ui, -apple-system, 'Hiragino Sans', sans-serif", color: "#2b2b2b", lineHeight: 1.7 };
const title = { fontSize: 24, fontWeight: 700, color: "#c2185b", marginBottom: 12 };
const lead = { fontSize: 15, marginBottom: 16 };
const input = { width: "100%", padding: 12, fontSize: 16, border: "1px solid #ddd", borderRadius: 10, marginBottom: 12 };
const btnPrimary = { width: "100%", padding: 14, fontSize: 16, background: "#e91e63", color: "white", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 600, marginBottom: 16 };
const btnChoice = { width: "100%", padding: 14, fontSize: 15, background: "#fff", color: "#c2185b", border: "1px solid #f48fb1", borderRadius: 10, cursor: "pointer", marginBottom: 8, textAlign: "left" };
const btnGhost = { width: "100%", padding: 10, fontSize: 14, background: "transparent", color: "#888", border: "none", cursor: "pointer", marginTop: 12 };
const progress = { fontSize: 13, color: "#888", marginBottom: 8 };
const question = { fontSize: 18, fontWeight: 600, marginBottom: 16, color: "#444" };
const choices = { display: "flex", flexDirection: "column", gap: 4 };
const resultCard = { background: "#fce4ec", padding: 24, borderRadius: 14, marginBottom: 20, textAlign: "center" };
const resultLabel = { fontSize: 22, fontWeight: 700, color: "#c2185b", marginBottom: 8 };
const resultScore = { fontSize: 16, color: "#555" };
const footer = { fontSize: 12, color: "#aaa", marginTop: 24, textAlign: "center" };
