/* Pixel theme covers the current cover, supplied artwork, and lazy-built pages. */
window.H = window.H || {};
H.pixel = (function () {
  const on = () => document.body.classList.contains("pixel");
  let generation = 0, serial = 0, resizeTimer;
  const waiting = new WeakSet();
  document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${[["px", 6], ["px-s", 3]].map(([id, c]) => `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feFlood x="${c >> 1}" y="${c >> 1}" width="1" height="1"/><feComposite width="${c}" height="${c}"/><feTile result="grid"/><feComposite in="SourceGraphic" in2="grid" operator="in"/><feMorphology operator="dilate" radius="${c >> 1}"/></filter>`).join("")}</svg>`);
  function bitmap(el) {
    if (el.querySelector("canvas.pxt") || !el.textContent.trim()) return;
    const text = el.textContent.trim(), cs = getComputedStyle(el), size = parseFloat(cs.fontSize) || 40, cell = Math.max(2, Math.round(size / 22)), small = Math.max(14, Math.round(size / cell));
    const c = document.createElement("canvas"), x = c.getContext("2d"), font = `900 ${small}px Estedad`;
    x.font = font; const w = Math.ceil(x.measureText(text).width) + 6, h = Math.ceil(small * 1.65);
    c.width = w; c.height = h; x.font = font; x.direction = "rtl"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = cs.color; x.fillText(text, w / 2, h / 2);
    const d = x.getImageData(0, 0, w, h); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 105 ? 255 : 0; x.putImageData(d, 0, 0);
    c.className = "pxt"; c.setAttribute("aria-hidden", "true"); c.style.width = w * cell + "px";
    const sr = document.createElement("span"); sr.className = "sr"; sr.textContent = text;
    el.dataset.plain = text; el.textContent = ""; el.append(sr, c);
  }
  function title(el) {
    if (!el.getBoundingClientRect().width) return;
    [...el.childNodes].forEach((n) => { if (n.nodeType === 3 && n.textContent.trim()) { const sp = document.createElement("span"); sp.textContent = n.textContent; n.replaceWith(sp); } });
    [...el.children].filter((k) => k.tagName !== "BR" && k.getAttribute("aria-hidden") !== "true").forEach(bitmap);
  }
  function snap(source) {
    if (source.dataset.pxd) return;
    const r = source.getBoundingClientRect(); if (r.width < 20 || r.height < 20) return;
    const isImage = source.tagName === "IMG";
    if (isImage && !source.complete) {
      if (!waiting.has(source)) { waiting.add(source); source.addEventListener("load", () => { waiting.delete(source); if (on()) snap(source); }, { once: true }); }
      return;
    }
    if (isImage && !source.naturalWidth) return;
    const W = source.clientWidth || r.width, Hh = source.clientHeight || r.height, cell = W > 500 ? 5 : W > 180 ? 4 : 3, w = Math.max(1, Math.round(W / cell)), h = Math.max(1, Math.round(Hh / cell));
    const token = String(++serial), epoch = generation; source.dataset.pxd = token;
    const paint = (image) => {
      if (!on() || generation !== epoch || !source.isConnected || source.dataset.pxd !== token) return;
      try {
        const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
        const iw = image.naturalWidth || w, ih = image.naturalHeight || h, fit = getComputedStyle(source).objectFit;
        if (isImage && (fit === "cover" || fit === "contain")) { const scale = fit === "cover" ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih); x.drawImage(image, (w - iw * scale) / 2, (h - ih * scale) / 2, iw * scale, ih * scale); }
        else x.drawImage(image, 0, 0, w, h);
        c.className = "pxv"; c.style.width = W + "px"; c.style.height = Hh + "px";
        const label = source.getAttribute("alt") || source.getAttribute("aria-label");
        if (label && source.getAttribute("aria-hidden") !== "true") { c.setAttribute("role", "img"); c.setAttribute("aria-label", label); } else c.setAttribute("aria-hidden", "true");
        source.dataset.pxDisplay = source.style.display; source.after(c); source.style.display = "none";
      } catch (error) { delete source.dataset.pxd; }
    };
    if (isImage) return paint(source);
    const svg = source.cloneNode(true); svg.setAttribute("xmlns", "http://www.w3.org/2000/svg"); svg.setAttribute("width", w); svg.setAttribute("height", h);
    const image = new Image(); image.onload = () => paint(image); image.onerror = () => { if (source.dataset.pxd === token) delete source.dataset.pxd; };
    image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  }
  function apply(root = document) {
    if (!on()) return;
    const epoch = generation;
    return document.fonts.load("900 40px Estedad").then(() => {
      if (!on() || generation !== epoch) return;
      root.querySelectorAll(".h-title,.s-title,.toc-title,.hello-title,.shelf-head h2,.cv-logo b,.zv h3").forEach(title);
      root.querySelectorAll(".mag-art,.h-polaroid .ph>svg,.hello-art>svg,.mini-polaroid>svg,.win-photo>svg").forEach(snap);
    });
  }
  function restore() {
    generation++;
    document.querySelectorAll("[data-plain]").forEach((el) => { el.textContent = el.dataset.plain; delete el.dataset.plain; });
    document.querySelectorAll("canvas.pxv").forEach((c) => c.remove());
    document.querySelectorAll("[data-pxd]").forEach((s) => { s.style.display = s.dataset.pxDisplay || ""; delete s.dataset.pxd; delete s.dataset.pxDisplay; });
  }
  function set(v) { restore(); document.body.classList.toggle("pixel", v); try { localStorage.setItem("decmag-pixel", JSON.stringify(v)); } catch (e) {} if (v) apply(); document.dispatchEvent(new Event("mag:theme")); H.pageFit?.refresh(); }
  addEventListener("resize", () => { clearTimeout(resizeTimer); if (on()) resizeTimer = setTimeout(() => { if (on()) { restore(); apply(); } }, 160); });
  return { set, apply, get on() { return on(); } };
})();
