"use client";

// Desktop shows every step's text with its summary hidden (CSS, through ::details-content). A browser too old for
// ::details-content would hide the text of a closed <details>, so on desktop this opens them; in a current browser
// it changes nothing that shows. On phones it does nothing: the rows start closed.
import { useEffect, useRef } from "react";
import { PHONE_QUERY } from "../foundation";

export function StepsOpen() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const ol = ref.current?.previousElementSibling;
    if (!ol || CSS.supports("selector(::details-content)")) return;
    const mq = window.matchMedia(PHONE_QUERY);
    const sync = () => ol.querySelectorAll("details").forEach((d) => (d.open = !mq.matches));
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return <span ref={ref} hidden />;
}
