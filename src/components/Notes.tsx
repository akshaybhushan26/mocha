import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { Modal, Reveal, remember } from "./Paper";
import type { StoryData } from "@/content";
export function Notes({ d }: { d: StoryData }) {
  const [opened, setOpened] = useState<number[]>([]),
    [active, set] = useState(-1);
  const key = "paper-" + d.mode;
  useEffect(() => {
    try {
      const stored = JSON.parse(remember(key) || "[]");
      if (Array.isArray(stored))
        queueMicrotask(() =>
          setOpened(
            stored.filter((i) => Number.isInteger(i) && i >= 0 && i < 30),
          ),
        );
    } catch {}
  }, [key]);
  return (
    <section className="chapter notes">
      <Reveal>
        <h2>{d.copy.notes}</h2>
        <p>{d.copy.days}</p>
      </Reveal>
      {d.notesMode === "physical" ? (
        <p className="hand mt-12">{d.teaser}</p>
      ) : (
        <>
          <div className="noteGrid">
            {d.notes.map((_, i) => (
              <button
                key={i}
                className={opened.includes(i) ? "opened" : ""}
                style={{ rotate: (((i * 17) % 31) - 15) / 3 + "deg" }}
                onClick={() => {
                  set(i);
                  if (!opened.includes(i)) {
                    const next = [...opened, i];
                    setOpened(next);
                    remember(key, JSON.stringify(next));
                  }
                }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {opened.includes(i) && <Check size={14} />}
              </button>
            ))}
          </div>
          <p aria-live="polite">{opened.length} of 30 little notes opened.</p>
          {opened.length === 30 && (
            <Reveal className="hand mt-6">{d.eggs.complete}</Reveal>
          )}
          {active >= 0 && (
            <Modal title={"Note " + (active + 1)} close={() => set(-1)}>
              <div className="unfold">
                <small>{String(active + 1).padStart(2, "0")}</small>
                <p className="hand">{d.notes[active]}</p>♡
              </div>
            </Modal>
          )}
        </>
      )}
    </section>
  );
}
