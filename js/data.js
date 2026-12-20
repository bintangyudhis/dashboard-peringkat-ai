// Data snapshot 18-19 Desember 2026.
// Sumber utama: LMArena Leaderboard Dataset (Hugging Face, CC BY 4.0)
//   https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset
// Sumber pendukung: Artificial Analysis Intelligence Index v5.1
//   https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1
// Nilai null berarti tidak dicantumkan pada sumber, bukan nol.

const PROVIDER_COLORS = {
  Anthropic: "#C15F3C",
  Google: "#2F6FDE",
  OpenAI: "#0E7C66",
  Meta: "#5B6ABF",
  "Z.ai": "#8A6D1F",
  "Moonshot AI": "#7C4D8C",
  Alibaba: "#C2410C",
  Xiaomi: "#B45309",
  xAI: "#4B5563",
  DeepSeek: "#3E7CB1",
  Mistral: "#9A3412",
};

// 12 model pilihan dari kategori overall, subset text_style_control,
// snapshot LMArena 18 Desember 2026. Skor AA memakai Intelligence Index v5.1.
// Catatan varian: rating Arena Claude Opus 5.5 memakai varian High,
// skor AA 55 memakai varian Max.
const PROVIDER_ICONS = {
  OpenAI: "assets/icons/openai.svg",
  Anthropic: "assets/icons/anthropic.svg",
  Google: "assets/icons/gemini.svg",
  Meta: "assets/icons/meta.svg",
  DeepSeek: "assets/icons/deepseek.svg",
  "Moonshot AI": "assets/icons/moonshot.svg",
  Mistral: "assets/icons/mistral.svg",
  Xiaomi: "assets/icons/xiaomi.svg",
  xAI: "assets/icons/xai.svg",
};

const MODELS = [
  { rank: 1, name: "GPT-6.3 Astra (Max)", provider: "OpenAI", license: "Proprietary", rating: 1549.6, votes: 4143, aa: 61, priceIn: 8, priceOut: 40 },
  { rank: 2, name: "Gemini 4 Carbon (High)", provider: "Google", license: "Proprietary", rating: 1527.0, votes: 12069, aa: 55, priceIn: 4, priceOut: 20 },
  { rank: 4, name: "Gemini 4 Neon (xHigh)", provider: "Google", license: "Proprietary", rating: 1513.5, votes: 13829, aa: 59, priceIn: 3, priceOut: 15 },
  { rank: 5, name: "Muse Wonder (Max)", provider: "Meta", license: "Proprietary", rating: 1513.2, votes: 24740, aa: null, priceIn: null, priceOut: null },
  { rank: 6, name: "Claude Fable 5.2 (Max)", provider: "Anthropic", license: "Proprietary", rating: 1506.6, votes: 10305, aa: 62, priceIn: 8, priceOut: 40 },
  { rank: 8, name: "Claude Opus 5.5 (High)", provider: "Anthropic", license: "Proprietary", rating: 1503.7, votes: 24236, aa: 55, priceIn: 4, priceOut: 20 },
  { rank: 15, name: "Gemini Helium (xHigh)", provider: "Google", license: "Proprietary", rating: 1495.5, votes: 5582, aa: 55, priceIn: 1.5, priceOut: 7.5 },
  { rank: 28, name: "Kimi K3.1 Pro (Max)", provider: "Moonshot AI", license: "Kimi K3.1 Pro License", rating: 1484.5, votes: 13832, aa: 43, priceIn: 2, priceOut: 10 },
  { rank: 31, name: "GLM-5.3 (Max)", provider: "Z.ai", license: "MIT", rating: 1482.3, votes: 42595, aa: null, priceIn: 1.4, priceOut: 4.4 },
  { rank: 51, name: "Claude Sonnet 5.5 (xHigh)", provider: "Anthropic", license: "Proprietary", rating: 1473.2, votes: 22883, aa: null, priceIn: 2, priceOut: 10 },
  { rank: 65, name: "GPT-6.2 Sol (Max)", provider: "OpenAI", license: "Proprietary", rating: 1464.6, votes: 23171, aa: 54, priceIn: 2, priceOut: 10 },
  { rank: 66, name: "DeepSeek-V4-Pro (High)", provider: "DeepSeek", license: "MIT", rating: 1463.8, votes: 9462, aa: null, priceIn: null, priceOut: null },
];

// Bar chart punya tiga metrik yang bisa diganti lewat segmented control.
const BAR_METRICS = {
  aa: {
    label: "Skor tes",
    title: "Skor tes benchmark (Intelligence Index)",
    unit: "poin",
    axisMin: 0,
    note: "Skor gabungan dari 9 tes Artificial Analysis. Makin panjang bar-nya, makin tinggi skornya.",
    items: [
      { name: "Claude Fable 5.2 (Max)", provider: "Anthropic", value: 62 },
      { name: "GPT-6.3 Astra (Max)", provider: "OpenAI", value: 61 },
      { name: "Gemini 4 Neon (xHigh)", provider: "Google", value: 59 },
      { name: "Claude Opus 5.5 (Max)", provider: "Anthropic", value: 55 },
      { name: "Gemini 4 Carbon (High)", provider: "Google", value: 55 },
      { name: "Gemini Helium (xHigh)", provider: "Google", value: 55 },
      { name: "GPT-6.2 Sol (Max)", provider: "OpenAI", value: 54 },
      { name: "Kimi K3.1 Pro (Max)", provider: "Moonshot AI", value: 43 },
      { name: "DeepSeek V4.1 Flash 1214 (Max)", provider: "DeepSeek", value: 38 },
      { name: "Mistral 5 Flash (Max)", provider: "Mistral", value: 37 },
    ],
  },
  arena: {
    label: "Rating",
    title: "Rating dari pilihan orang di LMArena",
    unit: "rating",
    axisMin: 1450,
    note: "Rating dari adu jawaban blind di LMArena, snapshot 18 Desember 2026. Sumbu saya mulai dari 1.450 supaya selisihnya kelihatan, jadi jangan baca panjang bar-nya sebagai perbandingan mutlak.",
    items: [
      { name: "GPT-6.3 Astra (Max)", provider: "OpenAI", value: 1549.6 },
      { name: "Gemini 4 Carbon (High)", provider: "Google", value: 1527.0 },
      { name: "Gemini 4 Argon (High)", provider: "Google", value: 1522.7 },
      { name: "Gemini 4 Neon (xHigh)", provider: "Google", value: 1513.5 },
      { name: "Muse Wonder (Max)", provider: "Meta", value: 1513.2 },
      { name: "Claude Fable 5.2 (Max)", provider: "Anthropic", value: 1506.6 },
      { name: "Claude Fable 5 (High)", provider: "Anthropic", value: 1503.9 },
      { name: "Claude Opus 5.5 (High)", provider: "Anthropic", value: 1503.7 },
      { name: "Claude Opus 4.6 (High)", provider: "Anthropic", value: 1502.9 },
      { name: "Claude Opus 4.7 (High)", provider: "Anthropic", value: 1501.3 },
    ],
  },
  price: {
    label: "Harga output",
    title: "Harga output per 1 juta token",
    unit: "USD",
    axisMin: 0,
    note: "Harga list API dari Artificial Analysis, dalam dolar AS. Makin panjang bar-nya, makin mahal. DeepSeek V4.1 Flash di sini model yang berbeda dari DeepSeek-V4-Pro di tabel.",
    items: [
      { name: "Claude Fable 5.2 (Max)", provider: "Anthropic", value: 40 },
      { name: "GPT-6.3 Astra (Max)", provider: "OpenAI", value: 40 },
      { name: "Gemini 4 Carbon (High)", provider: "Google", value: 20 },
      { name: "Claude Opus 5.5", provider: "Anthropic", value: 20 },
      { name: "Gemini 4 Neon (xHigh)", provider: "Google", value: 15 },
      { name: "GPT-6.2 Sol (Max)", provider: "OpenAI", value: 10 },
      { name: "Kimi K3.1 Pro (Max)", provider: "Moonshot AI", value: 10 },
      { name: "Claude Sonnet 5.5 (xHigh)", provider: "Anthropic", value: 10 },
      { name: "Gemini Helium (xHigh)", provider: "Google", value: 7.5 },
      { name: "GLM-5.3 (Max)", provider: "Z.ai", value: 4.4 },
      { name: "DeepSeek V4.1 Flash 1214", provider: "DeepSeek", value: 1.2 },
    ],
  },
};

// Line chart: rating model peringkat 1 kategori overall pada snapshot
// terakhir tiap periode, dari split full dataset LMArena.
const TREND = {
  labels: ["Agu 2024", "Des 2024", "Mar 2025", "Jun 2025", "Sep 2025", "Des 2025", "Mar 2026", "Jun 2026", "Sep 2026", "Des 2026"],
  values: [1288.8, 1327.9, 1358.8, 1466.6, 1452.9, 1490.2, 1504.2, 1508.2, 1524.8, 1549.6],
  leaders: [
    "chatgpt-4o-latest", "o1-2024-12-17", "chatgpt-4o-latest-20250326",
    "gemini-2.5-pro", "gemini-2.5-pro", "gemini-3-pro",
    "claude-opus-4-6-thinking", "claude-fable-5", "gemini-4-argon-high",
    "GPT-6.3 Astra (Max)",
  ],
};

// Pie chart: komposisi perusahaan pada 50 model teratas kategori overall,
// snapshot LMArena 18 Desember 2026. Total 50 model.
const PIE = {
  labels: ["Anthropic", "Google", "OpenAI", "Meta", "Z.ai", "Moonshot AI", "Alibaba", "Xiaomi", "xAI"],
  values: [13, 12, 10, 6, 3, 2, 2, 1, 1],
};
