"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CrewStage, type CrewHandle, type Placed } from "@/components/crew3/stage";

/** A crew stage that plays a moment once, when 40% of it is in view. */
export function CrewScene({
  members, size, onEnter, follow = true, entrance = false, className = "", label, handle, children,
}: {
  members: Placed[]; size: number; onEnter?: (crew: CrewHandle) => void; follow?: boolean; entrance?: boolean;
  className?: string; label?: string; handle?: React.RefObject<CrewHandle | null>; children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const own = useRef<CrewHandle>(null);
  const ref = handle ?? own;
  useEffect(() => {
    const el = box.current;
    if (!el || !onEnter) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      setTimeout(() => ref.current && onEnter(ref.current), 250);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [onEnter, ref]);
  return (
    <div ref={box} className={`relative ${className}`}>
      {children}
      <CrewStage ref={ref} members={members} size={size} follow={follow} entrance={entrance} label={label} />
    </div>
  );
}
