// Logika dashboard: tiga chart Chart.js, filter dan urut tabel, mode gelap.
(function () {
  "use strict";

  // Animasi chart dimatikan: data langsung terbaca, tangkapan layar akurat.
  const fmtID = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
  const fmtInt = new Intl.NumberFormat("id-ID");

  function themeColors() {
    const dark = document.documentElement.dataset.theme === "dark";
    return dark
      ? { ink: "#e5e7eb", muted: "#94a3b8", grid: "rgba(229,231,235,0.09)", card: "#111827", accent: "#60a5fa", teal: "#2dd4bf" }
      : { ink: "#111827", muted: "#64748b", grid: "rgba(17,24,39,0.08)", card: "#ffffff", accent: "#2563eb", teal: "#0f766e" };
  }

  const hasChart = typeof Chart !== "undefined";
  if (hasChart) {
    Chart.defaults.font.family = "'Fira Sans', system-ui, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  }

  let barChart, pieChart, lineChart;
  let activeMetric = "aa";

  function barConfig(metricKey) {
    const metric = BAR_METRICS[metricKey];
    const c = themeColors();
    return {
      type: "bar",
      data: {
        labels: metric.items.map((i) => i.name),
        datasets: [{
          label: metric.label,
          data: metric.items.map((i) => i.value),
          backgroundColor: metric.items.map((i) => PROVIDER_COLORS[i.provider] || c.muted),
          borderRadius: 4,
          barPercentage: 0.72,
          categoryPercentage: 0.82,
        }],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 900, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const item = metric.items[ctx.dataIndex];
                const value = metricKey === "price"
                  ? "$" + fmtID.format(ctx.parsed.x)
                  : fmtID.format(ctx.parsed.x) + " " + metric.unit;
                return " " + item.provider + ": " + value;
              },
            },
          },
        },
        scales: {
          x: {
            min: metric.axisMin,
            grid: { color: c.grid },
            border: { display: false },
            ticks: {
              color: c.muted,
              font: { family: "'Fira Code', monospace", size: 11 },
              callback: (v) => (metricKey === "price" ? "$" + v : fmtInt.format(v)),
            },
            title: {
              display: true,
              text: metricKey === "price" ? "USD per 1 juta token output" : metric.label,
              color: c.muted,
              font: { size: 11 },
            },
          },
          y: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: c.ink,
              font: { size: 12 },
              autoSkip: false,
              callback: function (value) {
                const label = this.getLabelForValue(value);
                return label.length > 30 ? label.slice(0, 29) + "…" : label;
              },
            },
          },
        },
      },
    };
  }

  function pieConfig() {
    const c = themeColors();
    const total = PIE.values.reduce((a, b) => a + b, 0);
    return {
      type: "pie",
      data: {
        labels: PIE.labels,
        datasets: [{
          data: PIE.values,
          backgroundColor: PIE.labels.map((l) => PROVIDER_COLORS[l] || c.muted),
          borderColor: c.card,
          borderWidth: 2,
          hoverOffset: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 900, easing: 'easeOutQuart' },
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: c.ink,
              boxWidth: 11,
              boxHeight: 11,
              padding: 12,
              font: { size: 12 },
              generateLabels: (chart) => {
                const data = chart.data;
                return data.labels.map((label, i) => ({
                  text: label + " (" + data.datasets[0].data[i] + ")",
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].backgroundColor[i],
                  index: i,
                }));
              },
            },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const pct = ((ctx.parsed / total) * 100).toFixed(0);
                return " " + ctx.parsed + " model (" + pct + "% dari top 50)";
              },
            },
          },
        },
      },
    };
  }

  function lineConfig() {
    const c = themeColors();
    return {
      type: "line",
      data: {
        labels: TREND.labels,
        datasets: [{
          label: "Rating model peringkat 1",
          data: TREND.values,
          borderColor: c.accent,
          backgroundColor: c.accent,
          borderWidth: 2.5,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: c.card,
          pointBorderColor: c.accent,
          pointBorderWidth: 2,
          tension: 0.25,
          fill: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 900, easing: 'easeOutQuart' },
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => items[0].label,
              label: (ctx) => " Rating: " + fmtID.format(ctx.parsed.y),
              afterLabel: (ctx) => " Model teratas: " + TREND.leaders[ctx.dataIndex],
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { color: c.grid },
            ticks: { color: c.muted, maxRotation: 0, autoSkipPadding: 14 },
          },
          y: {
            suggestedMin: 1250,
            grid: { color: c.grid },
            border: { display: false },
            ticks: {
              color: c.muted,
              font: { family: "'Fira Code', monospace", size: 11 },
              callback: (v) => fmtInt.format(v),
            },
            title: { display: true, text: "Rating LMArena", color: c.muted, font: { size: 11 } },
          },
        },
      },
    };
  }

  function renderCharts() {
    if (!hasChart) {
      document.getElementById("barNote").textContent =
        "Library Chart.js gagal dimuat. Tabel data di bawah tetap bisa dipakai.";
      return;
    }
    if (barChart) barChart.destroy();
    if (pieChart) pieChart.destroy();
    if (lineChart) lineChart.destroy();
    barChart = new Chart(document.getElementById("barChart"), barConfig(activeMetric));
    pieChart = new Chart(document.getElementById("pieChart"), pieConfig());
    lineChart = new Chart(document.getElementById("lineChart"), lineConfig());
    document.getElementById("barTitle").textContent = BAR_METRICS[activeMetric].title;
    document.getElementById("barNote").textContent = BAR_METRICS[activeMetric].note;
  }

  // Segmented control metrik bar chart
  document.querySelectorAll(".segmented button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMetric = btn.dataset.metric;
      document.querySelectorAll(".segmented button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn)));
      renderCharts();
    });
  });

  // Tabel: cari, filter perusahaan, urutkan
  const tbody = document.getElementById("modelTableBody");
  const searchInput = document.getElementById("searchInput");
  const providerSelect = document.getElementById("providerSelect");
  const sortSelect = document.getElementById("sortSelect");
  const tableEmpty = document.getElementById("tableEmpty");
  const tableCount = document.getElementById("tableCount");
  const maxRating = Math.max(...MODELS.map((m) => m.rating));

  [...new Set(MODELS.map((m) => m.provider))].sort().forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    providerSelect.appendChild(opt);
  });

  function cell(text, className) {
    const td = document.createElement("td");
    if (className) td.className = className;
    td.textContent = text;
    return td;
  }

  function missingCell() {
    const td = cell("-", "num missing");
    td.title = "Tidak dicantumkan pada sumber";
    return td;
  }

  function renderTable() {
    const query = searchInput.value.trim().toLowerCase();
    const provider = providerSelect.value;
    const sortKey = sortSelect.value;

    let rows = MODELS.filter((m) =>
      (!provider || m.provider === provider) &&
      (!query || (m.name + " " + m.provider).toLowerCase().includes(query)));

    rows = rows.slice().sort((a, b) => {
      if (sortKey === "rank") return a.rank - b.rank;
      if (sortKey === "priceOut") {
        if (a.priceOut === null) return 1;
        if (b.priceOut === null) return -1;
        return a.priceOut - b.priceOut;
      }
      const av = a[sortKey], bv = b[sortKey];
      if (av === null) return 1;
      if (bv === null) return -1;
      return bv - av;
    });

    // Baris dibangun dengan textContent, bukan innerHTML, agar aman dari XSS.
    tbody.replaceChildren(...rows.map((m) => {
      const tr = document.createElement("tr");

      const providerCell = document.createElement("td");
      providerCell.className = "provider";
      if (PROVIDER_ICONS[m.provider]) {
        const icon = document.createElement("img");
        icon.className = "provider-icon";
        icon.src = PROVIDER_ICONS[m.provider];
        icon.alt = "";
        icon.width = 18;
        icon.height = 18;
        providerCell.append(icon, document.createTextNode(m.provider));
      } else {
        const dot = document.createElement("span");
        dot.className = "provider-dot";
        dot.style.background = PROVIDER_COLORS[m.provider] || "#888";
        providerCell.append(dot, document.createTextNode(m.provider));
      }

      const licenseCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "license" + (m.license === "MIT" ? " license-open" : "");
      badge.textContent = m.license;
      licenseCell.appendChild(badge);

      const ratingCell = cell(fmtID.format(m.rating), "num rating-cell");
      const bar = document.createElement("span");
      bar.className = "rating-bar";
      bar.setAttribute("aria-hidden", "true");
      const fill = document.createElement("i");
      fill.style.width = Math.round((m.rating / maxRating) * 100) + "%";
      bar.appendChild(fill);
      ratingCell.appendChild(bar);

      tr.append(
        cell("#" + m.rank, "num rank"),
        cell(m.name, "model"),
        providerCell,
        licenseCell,
        ratingCell,
        cell(fmtInt.format(m.votes), "num"),
        m.aa === null ? missingCell() : cell(String(m.aa), "num"),
        m.priceIn === null
          ? missingCell()
          : cell("$" + fmtID.format(m.priceIn) + " / $" + fmtID.format(m.priceOut), "num"),
      );
      return tr;
    }));

    tableEmpty.hidden = rows.length > 0;
    tableCount.textContent = "Menampilkan " + rows.length + " dari " + MODELS.length + " model. ";
  }

  [searchInput, providerSelect, sortSelect].forEach((el) =>
    el.addEventListener("input", renderTable));

  // Mode gelap: tersimpan, menghormati preferensi sistem pada kunjungan pertama
  const toggle = document.getElementById("themeToggle");
  const toggleLabel = document.getElementById("themeToggleLabel");

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggleLabel.textContent = dark ? "Mode terang" : "Mode gelap";
    try { localStorage.setItem("dashboard-theme", theme); } catch (e) { /* abaikan */ }
  }

  let initial = "light";
  try {
    initial = localStorage.getItem("dashboard-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch (e) { /* abaikan */ }
  applyTheme(initial);

  toggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    renderCharts();
  });

  renderCharts();
  renderTable();
})();


// Kartu dan bagian muncul halus saat masuk layar.
(function () {
  var targets = document.querySelectorAll(".kpi, .card, .insight, .method-grid > div");
  if (!("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  targets.forEach(function (el) { el.classList.add("reveal"); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) { io.observe(el); });
})();


// Angka KPI menghitung naik saat halaman dibuka.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".kpi-value").forEach(function (el) {
    var match = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!match) return;
    var target = parseInt(match[1], 10);
    var suffix = el.innerHTML.slice(el.innerHTML.indexOf(match[1]) + match[1].length);
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.innerHTML = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
})();


// Animasi dekoratif berhenti saat tab disembunyikan atau hero keluar layar.
(function () {
  var hero = document.querySelector(".hero");
  function setPaused(paused) {
    document.documentElement.classList.toggle("anim-paused", paused);
  }
  document.addEventListener("visibilitychange", function () {
    setPaused(document.hidden);
  });
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      if (!document.hidden) setPaused(!entries[0].isIntersecting);
    }, { threshold: 0.02 }).observe(hero);
  }
})();
