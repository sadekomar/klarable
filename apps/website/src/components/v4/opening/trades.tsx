"use client";

// The five trades and the not-for line (PAGE.md 5.2, COPY.md 4). One list in server HTML, every word in it, nothing
// behind a tap: on desktop each trade is a panel, on phones a row with its line under the name, so the section
// answers "is this for me?" without a single tap. The not-for line is the list's last item, in the page's "hole"
// language: a dashed outline where a panel would be on desktop, the last row on phones.
//
// The drawings draw themselves in when the list comes into view, one after another, and a hovered trade (fine
// pointer) draws its drawing again and plays its one move. Nothing here is pressable, so nothing changes colour.
import { useEffect, useRef } from "react";
import { WHO } from "./copy";
import { NotebookDrawing, TradeDrawing } from "./trade-drawings";
import styles from "./who.module.css";

function play(el: Element | null) {
  if (!(el instanceof HTMLElement)) return;
  el.removeAttribute("data-play");
  void el.offsetWidth; // restart the CSS animations
  el.setAttribute("data-play", "");
}

export function Trades() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const items = Array.from(ul.children).filter((li) => li.querySelector("svg"));
    // the drawings wait, empty, until the list is in view; then each draws in, 90 ms after the one before
    ul.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        items.forEach((li, i) => {
          (li as HTMLElement).style.setProperty("--draw-delay", `${i * 90}ms`);
          play(li);
        });
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(ul);
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={list} className={styles.trades} aria-label="Trades">
      {WHO.trades.map((t) => (
        <li
          key={t.name}
          className={styles.trade}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            e.currentTarget.style.setProperty("--draw-delay", "0ms");
            play(e.currentTarget);
          }}
        >
          <TradeDrawing trade={t.name} />
          <h3 className={styles.tradeName}>{t.name}</h3>
          <p className={styles.line}>{t.line}</p>
        </li>
      ))}
      <li className={styles.notFor}>
        <NotebookDrawing />
        <p className={styles.line}>{WHO.notFor}</p>
      </li>
    </ul>
  );
}
