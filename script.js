/* ========== EKHANE BODLAN: Join link, email, launch date ========== */
const DOWNLOAD = "https://github.com/bornoblaze/bornoblaze.github.io/releases/download/v1.6/BornoBlaze-Public-Setup.exe";
const JOIN = "https://www.facebook.com/najimhossain.mana",
  LAUNCH = new Date("2027-01-21T12:00:00+06:00");
const $ = (s) => document.querySelectorAll(s),
  nav = document.querySelector("nav");
$("[data-join]").forEach((a) => {
  a.href = JOIN;
  a.target = "_blank";
  a.rel = "noopener";
});
/* ========== MOBILE menu ========== */
const mb = document.getElementById("menu"),
  menu = (o) => {
    nav.classList.toggle("open", o);
    mb.classList.toggle("x", o);
    mb.setAttribute("aria-expanded", o);
  };
mb.onclick = () => menu(!nav.classList.contains("open"));
nav.onclick = () => menu(false);
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) menu(false);
});
/* ========== COUNTDOWN ========== */
function tick() {
  let s = Math.max(0, ((LAUNCH - Date.now()) / 1000) | 0);
  document.getElementById("cd").innerHTML = [
    [(s / 86400) | 0, "Days"],
    [(s / 3600) % 24 | 0, "Hours"],
    [(s / 60) % 60 | 0, "Mins"],
    [s % 60, "Secs"],
  ]
    .map((x) => `<div><b>${String(x[0]).padStart(2, "0")}</b>${x[1]}</div>`)
    .join("");
}
tick();
setInterval(tick, 1000);
/* ========== SCROLL korle section dekhano ========== */
const io = new IntersectionObserver((e) =>
  e.forEach((x) => x.isIntersecting && x.target.classList.add("in")),
);
$(".rv").forEach((e) => io.observe(e));
/* ========== BUTTON click effect ========== */
$(".btn").forEach((b) =>
  b.addEventListener("click", (e) => {
    const r = b.getBoundingClientRect(),
      s = document.createElement("span");
    s.className = "rip";
    s.style.cssText = `width:${r.width}px;height:${r.width}px;left:${e.clientX - r.left - r.width / 2}px;top:${e.clientY - r.top - r.width / 2}px`;
    b.append(s);
    setTimeout(() => s.remove(), 600);
  }),
);
/* ========== UDONTO aloo (ember) ========== */
for (let i = 0; i < 22; i++) {
  const d = document.createElement("i");
  d.className = "ember";
  d.style.cssText = `left:${Math.random() * 100}%;animation-duration:${6 + Math.random() * 9}s;animation-delay:-${Math.random() * 9}s`;
  document.body.append(d);
}
/* ========== SCROLL progress line ========== */
const prog = document.getElementById("prog");
addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  },
  { passive: true },
);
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
  const el = document.getElementById("typed"),
    words = ["আমার সোনার বাংলা", "দ্রুত বাংলা টাইপিং", "বর্ণ ব্লেজ"];
  const split = (t) =>
    window.Intl && Intl.Segmenter
      ? [...new Intl.Segmenter("bn").segment(t)].map((s) => s.segment)
      : [t];
  let w = 0,
    i = 0,
    dir = 1;
  (function type() {
    const c = split(words[w]);
    i += dir;
    el.textContent = c.slice(0, i).join("");
    let wait = dir > 0 ? 130 : 60;
    if (i >= c.length) {
      dir = -1;
      wait = 1600;
    } else if (i <= 0) {
      dir = 1;
      w = (w + 1) % words.length;
      wait = 350;
    }
    setTimeout(type, wait);
  })();
}

/* ========== DOWNLOAD button ========== */
const dl = document.getElementById("dl");
if (DOWNLOAD) dl.href = DOWNLOAD;
else
  dl.addEventListener("click", (e) => {
    e.preventDefault();
    dl.textContent = "Download link coming soon";
  });
