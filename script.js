/* ========== EKHANE BODLAN: Download, Join link, launch date ========== */
const DOWNLOAD = "https://github.com/bornoblaze/bornoblaze.github.io/releases/download/v1.6/BornoBlaze-Setup.exe";
const JOIN = "https://www.facebook.com/najimhossain.mana";
const LAUNCH = new Date("2027-01-21T12:00:00+06:00");
const $ = (s) => document.querySelectorAll(s);
$("[data-join]").forEach((a) => {
  a.href = JOIN;
  a.target = "_blank";
  a.rel = "noopener";
});
/* ========== MOBILE menu ========== */
const mb = document.getElementById("mobile-menu");
const nav = document.getElementById("site-navigation");
function menu(open) {
  nav.classList.toggle("open", open);
  mb.setAttribute("aria-expanded", String(open));
}
mb.addEventListener("click", () => menu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu(false);
  if (a.hash && a.hash !== "#") {
    nav.querySelectorAll(".nav-link").forEach(l => l.classList.toggle("active",l === a));
  }
}));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".site-header")) menu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") menu(false);
});
/* ========== COUNTDOWN ========== */
function tick() {
  const s = Math.max(0, Math.floor((LAUNCH - Date.now()) / 1000));
  document.getElementById("cd").innerHTML = [
    [Math.floor(s / 86400), "Days"],
    [Math.floor(s / 3600) % 24, "Hours"],
    [Math.floor(s / 60) % 60, "Mins"],
    [s % 60, "Secs"],
  ].map((x) => `<div><b>${String(x[0]).padStart(2, "0")}</b>${x[1]}</div>`).join("");
}
tick();
setInterval(tick, 1000);
/* ========== SCROLL korle section dekhano ========== */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((e) =>
    e.forEach((x) => x.isIntersecting && x.target.classList.add("in")),
  );
  $(".rv").forEach((e) => io.observe(e));
} else $(".rv").forEach((e) => e.classList.add("in"));
/* ========== BUTTON click effect ========== */
$(".btn").forEach((b) =>
  b.addEventListener("click", (e) => {
    const r = b.getBoundingClientRect();
    const s = document.createElement("span");
    s.className = "rip";
    s.style.cssText = `width:${r.width}px;height:${r.width}px;left:${e.clientX - r.left - r.width / 2}px;top:${e.clientY - r.top - r.width / 2}px`;
    b.append(s);
    setTimeout(() => s.remove(), 600);
  }),
);
/* ========== UDONTO aloo (ember) ========== */
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  for (let i = 0; i < 22; i++) {
    const d = document.createElement("i");
    d.className = "ember";
    d.style.cssText = `left:${Math.random() * 100}%;animation-duration:${6 + Math.random() * 9}s;animation-delay:-${Math.random() * 9}s`;
    document.body.append(d);
  }
}
/* ========== SCROLL progress line ========== */
const prog = document.getElementById("prog");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });
/* ========== CARD-e mouse glow ========== */
$("#features .card").forEach((c) =>
  c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", e.clientX - r.left + "px");
    c.style.setProperty("--y", e.clientY - r.top + "px");
  }),
);
/* ========== BANGLA typing animation ========== */
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const el = document.getElementById("typed");
  const words = ["আমার সোনার বাংলা", "দ্রুত বাংলা টাইপিং", "বর্ণ ব্লেজ"];
  const segmenter = window.Intl && Intl.Segmenter ? new Intl.Segmenter("bn") : null;
  const split = t => segmenter ? [...segmenter.segment(t)].map(s => s.segment) : [t];
  let w = 0, i = 0, dir = 1;
  (function type() {
    const c = split(words[w]);
    i += dir;
    el.textContent = c.slice(0, i).join("");
    let wait = dir > 0 ? 130 : 60;
    if (i >= c.length) { dir = -1; wait = 1600; }
    else if (i <= 0) { dir = 1; w = (w + 1) % words.length; wait = 350; }
    setTimeout(type, wait);
  })();
}
/* ========== DOWNLOAD buttons ========== */
$("[data-download]").forEach(dl => {
  if (DOWNLOAD) dl.href = DOWNLOAD;
  else dl.addEventListener("click", (e) => {
    e.preventDefault();
    dl.textContent = "Download link coming soon";
  });
});
