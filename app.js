(function () {
  "use strict";

  const I18N = {
    es: {
      skip: "Saltar al estudio",
      brandSub: "Crea portadas 1200x630 PNG, previsualiza enlaces sociales y copia tus meta tags",
      downloadPng: "Descargar PNG (1200x630)",
      editorHeading: "1. Contenido y estilo",
      reset: "Reiniciar",
      lblKicker: "Etiqueta superior",
      lblTitle: "Titulo principal",
      lblDesc: "Descripcion corta",
      lblDomain: "Dominio o autor",
      lblUrl: "URL del sitio (para meta tags)",
      lblTheme: "Estilo de portada",
      lblPattern: "Trama de fondo",
      lblAccent: "Color acento",
      canvasHeading: "2. Portada Open Graph en vivo",
      canvasSub: "Resolucion nativa 1200 x 630 px (relacion 1.91:1)",
      socialHeading: "3. Como se ve al compartir",
      socialSub: "Simulacion real con tu imagen generada.",
      metaHeading: "4. Etiquetas <meta> HTML",
      metaSub: "Pega este bloque dentro de tu <head>.",
      copyHtml: "Copiar HTML",
      copiedHtml: "Etiquetas HTML copiadas al portapapeles.",
      copyFallback: "Selecciona el bloque de codigo para copiarlo manualmente.",
      downloadedPng: "Descargado og-image-1200x630.png.",
      resetDone: "Valores de ejemplo restablecidos.",
      footer: "OG Card Studio — Generador local de portadas 1200x630 y meta tags (MIT).",
      defaultKicker: "OPEN SOURCE",
      defaultTitle: "Construye sitios rapidos y accesibles sin friccion",
      defaultDesc: "Herramientas ligeras, paletas WCAG 2.2 y codigo limpio listo para publicar en GitHub Pages.",
      themes: {
        nocturno: "Estudio Nocturno (Oscuro)",
        editorial: "Cuaderno Crema (Claro)",
        cartografia: "Cartografia Azul (Claro)",
        bosque: "Bosque Profundo (Oscuro)",
        tecnico: "Papel Tecnico (Alto Contraste)"
      },
      patterns: {
        grid: "Cuadricula",
        dots: "Puntos",
        topo: "Curvas",
        none: "Limpio"
      }
    },
    en: {
      skip: "Skip to studio",
      brandSub: "Create 1200x630 PNG covers, preview social links, and copy clean meta tags",
      downloadPng: "Download PNG (1200x630)",
      editorHeading: "1. Content & style",
      reset: "Reset",
      lblKicker: "Top badge",
      lblTitle: "Main title",
      lblDesc: "Short description",
      lblDomain: "Domain or author",
      lblUrl: "Site URL (for meta tags)",
      lblTheme: "Cover style",
      lblPattern: "Background pattern",
      lblAccent: "Accent color",
      canvasHeading: "2. Live Open Graph cover",
      canvasSub: "Native 1200 x 630 px resolution (1.91:1 aspect ratio)",
      socialHeading: "3. Social share preview",
      socialSub: "Realistic preview using your generated image.",
      metaHeading: "4. HTML <meta> tags",
      metaSub: "Paste this block inside your <head>.",
      copyHtml: "Copy HTML",
      copiedHtml: "HTML meta tags copied to clipboard.",
      copyFallback: "Select the code block to copy manually.",
      downloadedPng: "Downloaded og-image-1200x630.png.",
      resetDone: "Sample values restored.",
      footer: "OG Card Studio — Local 1200x630 cover & meta tag generator (MIT).",
      defaultKicker: "OPEN SOURCE",
      defaultTitle: "Build fast, accessible websites without the bloat",
      defaultDesc: "Lightweight tools, WCAG 2.2 palettes, and clean code ready to deploy on GitHub Pages.",
      themes: {
        nocturno: "Night Studio (Dark)",
        editorial: "Editorial Cream (Light)",
        cartografia: "Blue Cartography (Light)",
        bosque: "Deep Forest (Dark)",
        tecnico: "Technical Paper (High Contrast)"
      },
      patterns: {
        grid: "Grid",
        dots: "Dots",
        topo: "Contours",
        none: "Clean"
      }
    }
  };

  const COVER_THEMES = {
    nocturno: { bg: "#14110F", surface: "#1E1A17", ink: "#F3EDE4", soft: "#B5AA9B", line: "rgba(243,237,228,0.10)", accent: "#F2A33A" },
    editorial: { bg: "#FAF6EE", surface: "#F6D9C8", ink: "#2A2118", soft: "#5B4D3F", line: "rgba(42,33,24,0.10)", accent: "#8A2F12" },
    cartografia: { bg: "#E6EEF1", surface: "#FFFFFF", ink: "#0E2A38", soft: "#3F5B69", line: "rgba(14,42,56,0.10)", accent: "#0B6B4E" },
    bosque: { bg: "#0F1914", surface: "#17241D", ink: "#E8F0EB", soft: "#A5B8AE", line: "rgba(232,240,235,0.10)", accent: "#65C18C" },
    tecnico: { bg: "#FFFFFF", surface: "#F2F2F2", ink: "#101010", soft: "#4A4A4A", line: "rgba(16,16,16,0.10)", accent: "#1A3FD0" }
  };

  let lang = "es";
  let activeNet = "discord";
  let activeTheme = "nocturno";
  let activePattern = "grid";

  const canvas = document.getElementById("og-canvas");
  const ctx = canvas.getContext("2d");

  const inpKicker = document.getElementById("inp-kicker");
  const inpTitle = document.getElementById("inp-title");
  const inpDesc = document.getElementById("inp-desc");
  const inpDomain = document.getElementById("inp-domain");
  const inpUrl = document.getElementById("inp-url");
  const selTheme = document.getElementById("sel-theme");
  const selPattern = document.getElementById("sel-pattern");
  const inpAccent = document.getElementById("inp-accent");
  const accentHex = document.getElementById("accent-hex");
  const stageStatus = document.getElementById("stage-status");
  const socialMount = document.getElementById("social-preview-mount");
  const metaOutput = document.getElementById("meta-output");

  function t() {
    return I18N[lang] || I18N.es;
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function wrapLines(context, text, maxWidth, maxLines) {
    const words = (text || "").trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i += 1) {
      const test = current ? `${current} ${words[i]}` : words[i];
      if (context.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) break;
      } else {
        current = test;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    return lines;
  }

  function drawPattern(pattern, lineColor) {
    ctx.save();
    ctx.strokeStyle = lineColor;
    ctx.fillStyle = lineColor;
    ctx.lineWidth = 1;

    if (pattern === "grid") {
      for (let x = 0; x <= 1200; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 630);
        ctx.stroke();
      }
      for (let y = 0; y <= 630; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1200, y);
        ctx.stroke();
      }
    } else if (pattern === "dots") {
      for (let x = 32; x < 1200; x += 40) {
        for (let y = 32; y < 630; y += 40) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === "topo") {
      ctx.lineWidth = 2;
      for (let r = 120; r <= 780; r += 85) {
        ctx.beginPath();
        ctx.ellipse(1060, 120, r, r * 0.62, -0.25, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function renderCanvas() {
    const theme = COVER_THEMES[activeTheme] || COVER_THEMES.nocturno;
    const accent = inpAccent.value || theme.accent;

    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, 1200, 630);

    drawPattern(activePattern, theme.line);

    ctx.save();
    drawRoundedRect(56, 52, 1088, 526, 24);
    ctx.fillStyle = theme.surface;
    ctx.fill();
    ctx.strokeStyle = theme.line;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = accent;
    ctx.fillRect(108, 52, 180, 6);

    const kickerText = (inpKicker.value || "").trim();
    if (kickerText) {
      ctx.font = '600 22px "Figtree", system-ui, sans-serif';
      const kw = ctx.measureText(kickerText).width + 36;
      drawRoundedRect(108, 102, kw, 42, 999);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.fillStyle = "#14110F";
      if (activeTheme === "editorial" || activeTheme === "cartografia" || activeTheme === "tecnico") {
        ctx.fillStyle = "#FFFFFF";
      }
      ctx.textBaseline = "middle";
      ctx.fillText(kickerText, 126, 124);
    }

    ctx.fillStyle = theme.ink;
    ctx.textBaseline = "top";
    ctx.font = '700 60px "Outfit", system-ui, sans-serif';
    const titleLines = wrapLines(ctx, inpTitle.value, 980, 3);
    let y = kickerText ? 174 : 120;
    titleLines.forEach((line) => {
      ctx.fillText(line, 108, y);
      y += 72;
    });

    ctx.fillStyle = theme.soft;
    ctx.font = '400 28px "Figtree", system-ui, sans-serif';
    const descLines = wrapLines(ctx, inpDesc.value, 960, 2);
    y += 14;
    descLines.forEach((line) => {
      ctx.fillText(line, 108, y);
      y += 40;
    });

    ctx.strokeStyle = theme.line;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(108, 488);
    ctx.lineTo(1092, 488);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(120, 530, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.ink;
    ctx.font = '600 26px "Figtree", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillText((inpDomain.value || "").trim() || "example.dev", 144, 530);

    ctx.fillStyle = theme.soft;
    ctx.textAlign = "right";
    ctx.font = '400 22px "Figtree", system-ui, sans-serif';
    ctx.fillText("1200 x 630", 1092, 530);
    ctx.textAlign = "left";
  }

  function updateCounters() {
    const tLen = inpTitle.value.length;
    const dLen = inpDesc.value.length;
    const ct = document.getElementById("count-title");
    const cd = document.getElementById("count-desc");

    ct.textContent = `${tLen} / 60`;
    ct.className = `char-counter${tLen > 60 ? " is-over" : tLen > 50 ? " is-warn" : ""}`;

    cd.textContent = `${dLen} / 155`;
    cd.className = `char-counter${dLen > 155 ? " is-over" : dLen > 135 ? " is-warn" : ""}`;
  }

  function renderSocialPreview() {
    const imgUrl = canvas.toDataURL("image/png");
    const title = inpTitle.value.trim() || "Untitled";
    const desc = inpDesc.value.trim() || "";
    const domain = inpDomain.value.trim() || "example.dev";

    socialMount.replaceChildren();

    const img = document.createElement("img");
    img.className = "soc-img";
    img.src = imgUrl;
    img.alt = title;

    if (activeNet === "discord") {
      const box = document.createElement("div");
      box.className = "soc-discord";
      box.style.borderLeftColor = inpAccent.value;

      const site = document.createElement("span");
      site.className = "soc-discord-site";
      site.textContent = domain;

      const h = document.createElement("p");
      h.className = "soc-discord-title";
      h.textContent = title;

      const p = document.createElement("p");
      p.className = "soc-discord-desc";
      p.textContent = desc;

      box.append(site, h, p, img);
      socialMount.appendChild(box);
    } else if (activeNet === "whatsapp") {
      const box = document.createElement("div");
      box.className = "soc-whatsapp";
      const body = document.createElement("div");
      body.className = "soc-wa-body";
      const h = document.createElement("p");
      h.className = "soc-wa-title";
      h.textContent = title;
      const p = document.createElement("p");
      p.className = "soc-wa-desc";
      p.textContent = desc;
      const d = document.createElement("span");
      d.className = "soc-wa-domain";
      d.textContent = domain;
      body.append(h, p, d);
      box.append(img, body);
      socialMount.appendChild(box);
    } else if (activeNet === "x") {
      const box = document.createElement("div");
      box.className = "soc-x";
      const body = document.createElement("div");
      body.className = "soc-x-body";
      const d = document.createElement("span");
      d.className = "soc-x-domain";
      d.textContent = domain;
      const h = document.createElement("p");
      h.className = "soc-x-title";
      h.textContent = title;
      body.append(d, h);
      box.append(img, body);
      socialMount.appendChild(box);
    } else {
      const box = document.createElement("div");
      box.className = "soc-linkedin";
      const body = document.createElement("div");
      body.className = "soc-li-body";
      const h = document.createElement("p");
      h.className = "soc-li-title";
      h.textContent = title;
      const d = document.createElement("span");
      d.className = "soc-li-domain";
      d.textContent = domain;
      body.append(h, d);
      box.append(img, body);
      socialMount.appendChild(box);
    }
  }

  function renderMetaTags() {
    const title = escapeAttr(inpTitle.value.trim());
    const desc = escapeAttr(inpDesc.value.trim());
    const url = escapeAttr(inpUrl.value.trim() || "https://example.dev/");
    const imgPath = url.endsWith("/") ? `${url}og-image.png` : `${url}/og-image.png`;

    metaOutput.textContent =
`<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${imgPath}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${imgPath}">`;
  }

  function updateAll() {
    accentHex.textContent = inpAccent.value.toUpperCase();
    updateCounters();
    renderCanvas();
    renderSocialPreview();
    renderMetaTags();
  }

  function populateSelects() {
    const tr = t();
    selTheme.replaceChildren();
    Object.entries(tr.themes).forEach(([k, label]) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = label;
      selTheme.appendChild(opt);
    });
    selTheme.value = activeTheme;

    selPattern.replaceChildren();
    Object.entries(tr.patterns).forEach(([k, label]) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = label;
      selPattern.appendChild(opt);
    });
    selPattern.value = activePattern;
  }

  function applyTranslations() {
    const tr = t();
    document.documentElement.lang = lang;
    document.getElementById("skip-link").textContent = tr.skip;
    document.getElementById("brand-sub").textContent = tr.brandSub;
    document.getElementById("download-png-label").textContent = tr.downloadPng;
    document.getElementById("editor-heading").textContent = tr.editorHeading;
    document.getElementById("reset-btn").textContent = tr.reset;
    document.getElementById("lbl-kicker").textContent = tr.lblKicker;
    document.getElementById("lbl-title").textContent = tr.lblTitle;
    document.getElementById("lbl-desc").textContent = tr.lblDesc;
    document.getElementById("lbl-domain").textContent = tr.lblDomain;
    document.getElementById("lbl-url").textContent = tr.lblUrl;
    document.getElementById("lbl-theme").textContent = tr.lblTheme;
    document.getElementById("lbl-pattern").textContent = tr.lblPattern;
    document.getElementById("lbl-accent").textContent = tr.lblAccent;
    document.getElementById("canvas-heading").textContent = tr.canvasHeading;
    document.getElementById("canvas-sub").textContent = tr.canvasSub;
    document.getElementById("social-heading").textContent = tr.socialHeading;
    document.getElementById("social-sub").textContent = tr.socialSub;
    document.getElementById("meta-heading").textContent = tr.metaHeading;
    document.getElementById("meta-sub").textContent = tr.metaSub;
    document.getElementById("copy-meta-label").textContent = tr.copyHtml;
    document.getElementById("footer-copy").textContent = tr.footer;

    document.getElementById("lang-es").setAttribute("aria-pressed", String(lang === "es"));
    document.getElementById("lang-en").setAttribute("aria-pressed", String(lang === "en"));
    populateSelects();
  }

  [inpKicker, inpTitle, inpDesc, inpDomain, inpUrl, inpAccent].forEach((el) => {
    el.addEventListener("input", updateAll);
  });

  selTheme.addEventListener("change", () => {
    activeTheme = selTheme.value;
    const defAccent = COVER_THEMES[activeTheme]?.accent;
    if (defAccent) inpAccent.value = defAccent;
    updateAll();
  });

  selPattern.addEventListener("change", () => {
    activePattern = selPattern.value;
    updateAll();
  });

  document.querySelectorAll(".social-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeNet = tab.dataset.net || "discord";
      document.querySelectorAll(".social-tab").forEach((b) => {
        b.setAttribute("aria-selected", String(b === tab));
      });
      renderSocialPreview();
    });
  });

  document.getElementById("download-png-btn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "og-image-1200x630.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    stageStatus.textContent = t().downloadedPng;
    window.setTimeout(() => { stageStatus.textContent = ""; }, 3000);
  });

  document.getElementById("copy-meta-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(metaOutput.textContent || "");
      stageStatus.textContent = t().copiedHtml;
    } catch {
      stageStatus.textContent = t().copyFallback;
    }
    window.setTimeout(() => { stageStatus.textContent = ""; }, 3000);
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    const tr = t();
    inpKicker.value = tr.defaultKicker;
    inpTitle.value = tr.defaultTitle;
    inpDesc.value = tr.defaultDesc;
    inpDomain.value = "sebastianisz.github.io";
    inpUrl.value = "https://sebastianisz.github.io/mi-proyecto/";
    activeTheme = "nocturno";
    activePattern = "grid";
    inpAccent.value = COVER_THEMES.nocturno.accent;
    populateSelects();
    updateAll();
    stageStatus.textContent = tr.resetDone;
    window.setTimeout(() => { stageStatus.textContent = ""; }, 2500);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang === "en" ? "en" : "es";
      applyTranslations();
      updateAll();
    });
  });

  applyTranslations();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateAll);
  }
  updateAll();
})();
