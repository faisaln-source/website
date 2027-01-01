import Image from "next/image";
import type { CSSProperties } from "react";
import demos from "./heroDemos.json";
import styles from "./HeroSection.module.css";

export type DemoId = keyof typeof demos;
type Patch = (string | number)[]; // file, then left, top, width and height in % of the screen
type Step = { at: number[]; screen: Patch[]; phone: Patch[] };

export const DEMOS: Record<DemoId, Step[]> = demos;
const ORDER: DemoId[] = ["pos", "clinic", "custom", "site"];

/**
 * Laptop and phone acting out each product. A scene is one picture of the first state;
 * every step moves the cursor and lays small pictures of what changed on top.
 */
export function HeroDemo({ active, step, load }: { active: DemoId; step: number; load: DemoId[] }) {
  const scenes = (part: "screen" | "phone", sizes: string) =>
    ORDER.map((id, i) => (
      <div key={id} className={styles.scene} data-on={id === active || undefined}>
        {(i === 0 || load.length > 0) && <Image src={`/images/work/demo/${id}${part === "phone" ? "-phone" : ""}.webp`} alt="" fill sizes={sizes} quality={90} loading="eager" fetchPriority={i === 0 ? "high" : "low"} />}
        {load.includes(id) &&
          DEMOS[id].flatMap((s, n) =>
            s[part].map(([file, left, top, width, height]) => (
              // biome-ignore lint/performance/noImgElement: tiny crops, already at the right size
              <img
                key={file}
                className={styles.patch}
                // a scene on its way out keeps its last state
                data-on={id !== active || step > n || undefined}
                src={`/images/work/demo/${file}.webp`}
                alt=""
                style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
              />
            )),
          )}
      </div>
    ));
  const [x, y] = step ? DEMOS[active][step - 1].at : [62, 74];

  return (
    <div className={styles.devices} aria-hidden="true">
      <div className={styles.lid}>
        <div className={styles.view}>
          {scenes("screen", "(max-width: 1023px) 92vw, 900px")}
          <div className={styles.cursor} style={{ "--x": x, "--y": y } as CSSProperties}>
            {step > 0 && <i key={`${active}-${step}`} />}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15.5 11.2-7 1.1 4 7-3 1.7-4-7L4 21z" /></svg>
          </div>
        </div>
      </div>
      <div className={styles.base} />
      <div className={styles.phone}>
        <div>{scenes("phone", "220px")}</div>
      </div>
    </div>
  );
}
