"use client";

// The five trades and the not-for line (PAGE.md 5.2, COPY.md 4). One list in server HTML, every word in it, nothing
// behind a tap: on desktop each trade is a panel, on phones a row with its line under the name, so the section
// answers "is this for me?" without a single tap. The not-for line is the list's last item, in the page's "hole"
// language: a dashed outline where a panel would be on desktop, the last row on phones.
//
// The drawings are at rest when the list comes into view: no entrance, no stagger (taste 2.3). A hovered trade (fine
// pointer) draws its own drawing again and plays its one move, one drawing at a time. Nothing here is pressable, so
// nothing lifts or changes colour beyond the panel's quiet hover tint.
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
  return (
    <ul className={styles.trades} aria-label="Trades">
      {WHO.trades.map((t) => (
        <li
          key={t.name}
          className={styles.trade}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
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
