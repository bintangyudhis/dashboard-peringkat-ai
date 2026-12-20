# Model AI Frontier, Desember 2026

Dashboard visualisasi data berbasis web yang menjawab pertanyaan: dari model
AI yang ada sekarang, mana yang paling bagus, dan bagus menurut ukuran apa?

Model yang dibandingkan antara lain GPT dari OpenAI, Claude Fable, Opus, dan
Sonnet dari Anthropic, Gemini dari Google, Muse dari Meta, DeepSeek, Kimi
dari Moonshot, GLM dari Z.ai, dan Mistral. Claude Opus memang terkenal,
tetapi pada data Desember 2026 ini Opus 5.5 hanya peringkat 8 di LMArena.
Juaranya GPT-6.3 Astra menurut pilihan manusia dan Claude Fable 5.2 menurut
skor tes benchmark.

Tiga hal yang dibandingkan: disukai manusia atau tidak (rating LMArena,
hasil adu jawaban dua model secara blind), pintar di tes benchmark atau
tidak (Intelligence Index dari Artificial Analysis), dan mahal atau murah
harga pakainya (harga API per 1 juta token).

Tugas individu mata kuliah visualisasi data. Dibuat dengan HTML, CSS,
JavaScript, dan library [Chart.js](https://www.chartjs.org/) 4.4.7.

## Link aplikasi

- Aplikasi (domain sendiri): https://visdat.bintangyudhis.my.id
- Aplikasi (domain Vercel): https://dashboard-peringkat-ai.vercel.app
- Repository: https://github.com/bintangyudhis/dashboard-peringkat-ai

Setiap push ke branch `main` di GitHub otomatis men-deploy ulang aplikasi
di Vercel.

## Screenshot

Tampilan desktop:

![Screenshot dashboard desktop](docs/screenshot-desktop.png)

Tampilan smartphone:

![Screenshot dashboard mobile](docs/screenshot-mobile.png)

## Sumber dan deskripsi dataset

Dataset utama: **LMArena Leaderboard Dataset** di Hugging Face.

- Link dataset: https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset
- Viewer subset yang dipakai: https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest
- Lisensi: CC BY 4.0, dapat diakses publik tanpa login.
- Snapshot yang dipakai diterbitkan 18 Desember 2026, kategori `overall`,
  subset `text_style_control`. Split `full` dipakai untuk data historis tren.
- Kolom yang digunakan: `model_name`, `organization`, `license`, `rating`,
  `vote_count`, `rank`, `category`, `leaderboard_publish_date`.
- Rating adalah skor preferensi manusia dari pertarungan model secara blind,
  dihitung dengan metode Bradley-Terry. Ini bukan skor benchmark teknis murni.

Sumber pendukung: **Artificial Analysis Intelligence Index v5.1**
(19 Desember 2026) untuk skor benchmark dan harga list API.

- Artikel indeks: https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1
- Leaderboard model: https://artificialanalysis.ai/leaderboards/models
- Intelligence Index menggabungkan 9 evaluasi dalam kategori knowledge work,
  coding, science, dan general. Semua skor pada dashboard memakai satu versi
  indeks yang sama, v5.1.

Data 12 model pilihan pada tabel juga tersedia sebagai berkas
[`data/dataset.csv`](data/dataset.csv) agar mudah diperiksa ulang.

## Penjelasan visualisasi

### 1. Bar Chart: perbandingan antar model

Bar chart horizontal membandingkan nilai antar kategori model. Metriknya bisa
diganti lewat tombol di kanan atas kartu:

- **Intelligence Index**: skor benchmark 10 model, dari Claude Fable 5.2
  (62 poin) sampai Mistral 5 Flash (37 poin). Sumbu mulai dari nol.
- **Rating Arena**: rating LMArena 10 model teratas. Sumbu dipotong mulai
  1450 agar selisih terbaca, dan batas itu ditulis jelas pada catatan chart
  karena panjang batang bukan lagi proporsi nilai.
- **Harga output**: harga list output API per 1 juta token dalam USD, dari
  40 dolar (Claude Fable 5.2 dan GPT-6.3 Astra) sampai 1,20 dolar
  (DeepSeek V4.1 Flash).

Warna batang mengikuti perusahaan pembuat model, konsisten di semua chart
dan tabel.

### 2. Line Chart: tren dari waktu ke waktu

Line chart menampilkan rating model peringkat 1 kategori overall pada
snapshot terakhir tiap periode, dari Agustus 2024 (1.288,8, chatgpt-4o-latest)
sampai Desember 2026 (1.549,6, GPT-6.3 Astra). Tooltip menunjukkan nama model
teratas pada tiap titik.

Catatan kejujuran data: kenaikan tajam antara Maret dan Juni 2025 sebagian
dipengaruhi perubahan metodologi LMArena. Style control menjadi default pada
16 Mei 2025 dengan penyesuaian offset skala, lalu ada frequency-based
re-weighting pada 23 Juli 2025. Jadi garis ini menunjukkan rating teratas
dari waktu ke waktu, bukan bukti murni bahwa kemampuan model naik sebesar itu.

### 3. Pie Chart: proporsi dan komposisi

Pie chart menunjukkan komposisi perusahaan pada 50 model teratas kategori
overall, snapshot 18 Desember 2026: Anthropic 13 model, Google 12, OpenAI 10,
Meta 6, Z.ai 3, Moonshot AI 2, Alibaba 2, Xiaomi 1, dan xAI 1. Tiga
perusahaan teratas menguasai 35 dari 50 slot, atau 70 persen.

### Tabel data interaktif

Tabel 12 model pilihan berisi peringkat, perusahaan, lisensi, rating, jumlah
suara, Intelligence Index, dan harga input/output per 1 juta token. Tabel
bisa dicari berdasarkan nama, difilter berdasarkan perusahaan, dan diurutkan
berdasarkan peringkat, rating, skor indeks, harga termurah, atau suara
terbanyak.

Catatan varian: rating Arena Claude Opus 5.5 memakai varian High, sedangkan
skor Intelligence Index-nya memakai varian Max. DeepSeek V4.1 Flash pada bar
chart adalah model berbeda dari DeepSeek-V4-Pro pada tabel. Tanda strip pada
tabel berarti sumber tidak mencantumkan nilai untuk varian tersebut.

## Temuan utama

1. Juara benchmark bukan juara pilihan manusia. Claude Fable 5.2 memimpin
   Intelligence Index (62), tetapi peringkat 6 di LMArena. GPT-6.3 Astra
   peringkat 1 Arena, nomor dua di benchmark (61).
2. Tiga perusahaan menguasai papan atas: Anthropic, Google, dan OpenAI
   mengisi 70 persen top 50. Model berlisensi MIT seperti GLM-5.3 dan
   DeepSeek-V4-Pro baru muncul di peringkat 31 dan 66.
3. Harga output termahal 33 kali lipat yang termurah, 40 dolar berbanding
   1,20 dolar per 1 juta token, dengan selisih skor indeks 62 berbanding 38.

## Cakupan data

Dataset LMArena yang dipakai berisi 431 model dari 55 organisasi pada kategori
overall. Dashboard ini tidak menampilkan semuanya, hanya potongannya: 10 model
di bar chart, 50 teratas di pie chart, dan 12 model di tabel. Alasannya
sederhana, 431 model dalam satu chart tidak akan terbaca.

## Kesesuaian dengan ketentuan tugas

- Dataset relevan dan sumbernya bisa diakses: LMArena Leaderboard Dataset di
  Hugging Face (CC BY 4.0, tanpa login), didukung Artificial Analysis.
- Satu halaman dashboard dengan judul sesuai topik.
- Tiga visualisasi Chart.js: bar chart untuk membandingkan nilai antar model,
  line chart untuk tren rating dari 2024 sampai 2026, pie chart untuk
  proporsi perusahaan di 50 teratas.
- Setiap chart punya judul dan label yang jelas, warna konsisten per perusahaan.
- Tata letak rapi dan responsif, sudah diuji di desktop dan smartphone.
- Source code di GitHub, deployment di Vercel dengan URL publik, dan tiap push
  ke branch main otomatis deploy ulang.

## Teknologi dan struktur proyek

- HTML5, CSS3, JavaScript (vanilla, tanpa framework)
- Chart.js 4.4.7, disimpan lokal di `js/vendor/` agar dashboard tetap
  berjalan tanpa bergantung CDN
- Font Fira Sans dan Fira Code dari Google Fonts
- Deploy: GitHub ke Vercel, domain `visdat.bintangyudhis.my.id`

```text
.
├── index.html              Halaman dashboard
├── css/style.css           Gaya, tema terang dan gelap, responsif
├── js/data.js              Data snapshot dan sumbernya
├── js/app.js               Logika chart, tabel, filter, mode gelap
├── js/vendor/              Chart.js 4.4.7 (MIT)
├── data/dataset.csv        Data 12 model pilihan
├── docs/                   Screenshot desktop dan mobile
└── vercel.json             Konfigurasi deploy dan header keamanan
```

## Menjalankan secara lokal

Cukup buka `index.html` di browser. Kalau mau lebih rapi, pakai ekstensi
Live Server di VS Code. Tidak ada backend dan tidak ada proses build, sesuai
ketentuan tugas yang meminta HTML, CSS, JavaScript, dan Chart.js.

## Referensi desain

Pola layout mengacu pada dashboard open source kelas atas yang diverifikasi
di GitHub pada Desember 2026, tanpa menyalin kodenya:

- [Tabler](https://github.com/tabler/tabler) (MIT): header halaman tipis,
  baris KPI, kartu chart dengan kontrol di kanan atas.
- [Umami](https://github.com/umami-software/umami) (MIT): satu halaman
  analitik bersih, filter yang mengubah panel, daftar peringkat dengan
  batang proporsi.
- [shadcn/ui](https://github.com/shadcn-ui/ui) (MIT): palet netral dengan
  satu aksen, border tipis, bayangan minimal.
- [Tremor](https://github.com/tremorlabs/tremor) (Apache-2.0): bar list
  berperingkat horizontal untuk nama kategori yang panjang.

## Penulis

Bintang Yudhistira, mahasiswa Informatika, Telkom University Purwokerto.
