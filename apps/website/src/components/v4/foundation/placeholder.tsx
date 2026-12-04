// A visible stand-in for a part a package has not built yet. Only for the stubs; never shipped as final. Delete
// it from your package's section when the real thing is in.
import type { ReactNode } from "react";
import styles from "./placeholder.module.css";

export function Placeholder({ pkg, spec, height = 240, children }: { pkg: string; spec: string; height?: number; children?: ReactNode }) {
  return (
    <div className={styles.placeholder} style={{ minHeight: height }} data-placeholder={pkg}>
      <p>
        {pkg} package · {spec}
      </p>
      {children}
    </div>
  );
}
