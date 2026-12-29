import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Modal, Picture, Reveal } from "./Paper";
import type { StoryData } from "@/content";
export function Album({ d }: { d: StoryData }) {
  const [active, set] = useState(-1);
  const photo = d.photos[active];
  const groups = new Map<string, number[]>();
  d.photos.forEach(({ heading }, i) => {
    if (!groups.has(heading)) groups.set(heading, []);
    groups.get(heading)!.push(i);
  });
  const step = (delta: number) =>
    set((active + delta + d.photos.length) % d.photos.length);
  return (
    <section className="chapter album">
      <Reveal>
        <h2>{d.copy.gallery}</h2>
        <p>{d.copy.moments}</p>
      </Reveal>
      {Array.from(groups, ([heading, indices]) => (
        <div key={heading}>
          {heading && (
            <Reveal>
              <h3 className="albumHeading">{heading}</h3>
            </Reveal>
          )}
          <div className="prints">
            {indices.map((i) => {
              const p = d.photos[i];
              return (
                <Reveal key={p.image || p.label} className="printSlot">
                  <button
                    className="print"
                    onClick={() => set(i)}
                    aria-label={
                      "Expand photo " + (i + 1) + (p.alt ? ", " + p.alt : "")
                    }
                  >
                    <span
                      className="frame"
                      style={{ aspectRatio: p.ratio || undefined }}
                    >
                      <Picture
                        src={p.image}
                        alt={p.alt || p.caption}
                        label={p.label}
                        index={i}
                      />
                    </span>
                    <span className="hand">
                      {p.caption || (d.preview ? "[CAPTION]" : "")}
                    </span>
                    <small>
                      {[p.date, p.location].filter(Boolean).join(" · ")}
                    </small>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      ))}
      {photo && (
        <Modal title="Photograph" close={() => set(-1)} step={step}>
          <div className="lightbox">
            <div className="largePhoto" key={photo.image || photo.label}>
              <Picture
                src={photo.image}
                alt={photo.alt || photo.caption}
                label={photo.label}
                index={active}
                large
              />
            </div>
            <div className="flex justify-between items-center gap-3">
              <button aria-label="Previous" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <div>
                <p className="hand">{photo.caption}</p>
                <small>
                  {[
                    photo.date,
                    photo.location,
                    active + 1 + " / " + d.photos.length,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
              </div>
              <button aria-label="Next" onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
function Counter({ start }: { start: string }) {
  const [elapsed, set] = useState<number>();
  useEffect(() => {
    const tick = () =>
      set(Math.max(0, Math.floor((Date.now() - Date.parse(start)) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [start]);
  return (
    <div className="counter flex justify-center">
      {["Days", "Hours", "Minutes", "Seconds"].map((unit, i) => (
        <div key={unit}>
          {elapsed === undefined
            ? "–"
            : String(
                Math.floor(elapsed / [86400, 3600, 60, 1][i]) %
                  [Infinity, 24, 60, 60][i],
              ).padStart(2, "0")}
          <small>{unit}</small>
        </div>
      ))}
    </div>
  );
}
export function Timeline({ d }: { d: StoryData }) {
  const [active, set] = useState(-1);
  const [bad, fail] = useState(false);
  return (
    <section className="chapter timeline">
      <Reveal>
        <h2>
          {new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
          })
            .format(new Date(d.start))
            .replaceAll("/", ".")}
        </h2>
        <p className="hand">{d.copy.us}</p>
        <blockquote>{d.copy.blue}</blockquote>
        <Counter start={d.start} />
      </Reveal>
      <div className="events">
        {d.events.map((e, i) => (
          <Reveal key={i}>
            <button
              aria-expanded={i === active}
              onClick={() => {
                set(active === i ? -1 : i);
                fail(false);
              }}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {e.title}
              <Plus />
            </button>
            {active === i && (
              <div className="memory">
                <small>{e.date || (d.preview ? "[DATE]" : "")}</small>
                {e.media.endsWith(".mp4") && !bad ? (
                  <video
                    src={e.media}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => fail(true)}
                  />
                ) : (e.media || d.preview) && !bad ? (
                  <div className="still">
                    <Picture
                      src={e.media}
                      alt={e.title}
                      label="[PHOTO OR VIDEO]"
                      index={i}
                    />
                  </div>
                ) : null}
                <p>{e.description || (d.preview ? "[YOUR MEMORY]" : "")}</p>
                <p className="hand">{e.annotation}</p>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
