"use client";

// The five trades and the not-for line (PAGE.md 5.2, COPY.md 4). One list in server HTML, every word in it. On
// desktop each trade is an open panel; on phones each is a <details> row with the drawing and the trade name as
// its summary and the line inside (PAGE.md 7 rule 4). Desktop CSS shows the content of closed <details> too
// (::details-content), and this component sets `open` there after mount so the state the screen reader hears
// matches what is drawn; nothing moves.
//
// Hover a trade (fine pointer) or open it (phone) and its drawing plays its one move once.
import { useEffect, useRef } from "react";
import { PHONE_QUERY } from "../foundation";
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
    if (!ul) return;
    const phone = matchMedia(PHONE_QUERY);
    const all = () => Array.from(ul.querySelectorAll("details"));
    const sync = () => {
      if (!phone.matches) all().forEach((d) => (d.open = true));
      else all().forEach((d) => (d.open = false));
    };
    sync();
    phone.addEventListener("change", sync);
    return () => phone.removeEventListener("change", sync);
  }, []);

  return (
    <ul ref={list} className={styles.trades} aria-label="Trades">
      {WHO.trades.map((t) => (
        <li
          key={t.name}
          className={styles.trade}
          onPointerEnter={(e) => e.pointerType === "mouse" && play(e.currentTarget)}
        >
          <details
            className={styles.details}
            onToggle={(e) => e.currentTarget.open && matchMedia(PHONE_QUERY).matches && play(e.currentTarget.closest("li"))}
          >
            <summary
              className={styles.summary}
              onClick={(e) => {
                // Desktop shows every trade; the summary is a heading there, not a control.
                if (!matchMedia(PHONE_QUERY).matches) e.preventDefault();
              }}
            >
              <TradeDrawing trade={t.name} />
              <span className={styles.tradeName}>{t.name}</span>
              <i className={styles.chevron} aria-hidden="true" />
            </summary>
            <p className={styles.line}>{t.line}</p>
          </details>
        </li>
      ))}
      <li className={styles.notFor}>
        <NotebookDrawing />
        <p>{WHO.notFor}</p>
      </li>
    </ul>
  );
}
