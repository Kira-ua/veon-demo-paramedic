// Interactions of the homepage: situations tabs, inline video, mobile menu, floating contact button.
const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

// Situations: tabs (anchors work without JS)
const tabs = $$<HTMLAnchorElement>(".sit__tab");
const panels = $$<HTMLElement>(".pair");
function select(tab: HTMLAnchorElement, focus = false) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
  });
  const id = tab.getAttribute("aria-controls");
  panels.forEach((p) => p.classList.toggle("is-active", p.id === id));
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", (e) => { e.preventDefault(); select(t); });
  t.addEventListener("keydown", (e) => {
    const k = e.key;
    if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "ArrowRight" && k !== "ArrowLeft") return;
    e.preventDefault();
    const next = tabs[(i + (k === "ArrowDown" || k === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    select(next, true);
  });
});

// Guides: open the client's YouTube video inline (privacy-enhanced embed), fallback is the channel link
$$<HTMLAnchorElement>(".guide__btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const id = btn.dataset.yt;
    const slot = btn.closest(".guide")?.querySelector<HTMLElement>(".guide__slot");
    if (!id || !slot) return;
    e.preventDefault();
    if (slot.hidden) {
      if (!slot.firstElementChild) {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
        f.title = btn.closest(".guide")?.querySelector(".guide__title")?.textContent ?? "Відео";
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        slot.appendChild(f);
      }
      slot.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    } else {
      slot.hidden = true;
      slot.replaceChildren();
      btn.setAttribute("aria-expanded", "false");
    }
  });
});

// Watch buttons elsewhere lead to the matching video in the guides list and open it
$$<HTMLAnchorElement>("[data-open-video]").forEach((a) => {
  a.addEventListener("click", () => {
    const li = document.getElementById(`video-${a.dataset.openVideo}`);
    const b = li?.querySelector<HTMLAnchorElement>(".guide__btn");
    if (b && li?.querySelector<HTMLElement>(".guide__slot")?.hidden) b.click();
  });
});

// Mobile menu: close on anchor choice or Escape
const menu = document.querySelector<HTMLDetailsElement>(".menu");
if (menu) {
  menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) menu.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); } });
}

// Floating contact button: after the first screen, never over the order buttons or contacts
const fab = document.querySelector<HTMLElement>(".fab");
const hero = document.querySelector<HTMLElement>("#hero");
if (fab && hero && "IntersectionObserver" in window) {
  let heroSeen = true;
  const hides = new Set<Element>();
  const update = () => fab.classList.toggle("is-shown", !heroSeen && hides.size === 0);
  new IntersectionObserver((en) => { heroSeen = en[0].isIntersecting; update(); }, { rootMargin: "0px 0px -20% 0px" }).observe(hero);
  const io = new IntersectionObserver((en) => {
    en.forEach((x) => (x.isIntersecting ? hides.add(x.target) : hides.delete(x.target)));
    update();
  });
  $$("[data-fab-hide]").forEach((el) => io.observe(el));
}
