"use client";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { LockKeyhole, ArrowDown, Coffee, Star, RotateCcw } from "lucide-react";
import dynamic from "next/dynamic";
import type { StoryData } from "@/content";
import { Flowers, Envelope } from "./Art";
import { Reveal, Modal, Picture, remember } from "./Paper";
import Sound from "./Sound";
const Album = dynamic(() => import("./Album").then((m) => m.Album));
const Timeline = dynamic(() => import("./Album").then((m) => m.Timeline));
const Notes = dynamic(() => import("./Notes").then((m) => m.Notes));
function Intro({ d }: { d: StoryData }) {
  const reduce = useReducedMotion();
  const c = d.copy;
  const { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 900], [0, 130]);
  return (
    <section className="scene intro">
      <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : y }}>
        <Flowers />
      </motion.div>
      {c.intro.map((line, i) => (
        <motion.p
          key={i}
          className="cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: reduce ? 0 : [0, 1, 1, 0] }}
          transition={{ duration: 2, delay: i * 2, times: [0, 0.27, 0.72, 1] }}
        >
          {line}
        </motion.p>
      ))}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        className="heroTitle"
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduce ? 0 : 6, duration: reduce ? 0 : 1.3 }}
      >
        <h1>
          {c.greeting}
          <br />
          <em>{d.nickname}.</em>
        </h1>
        <p>{c.theme}</p>
        <p className="hand">{c.love}</p>
      </motion.div>
      <button
        className="scroll"
        aria-label="Continue"
        onClick={(e) =>
          e.currentTarget.parentElement?.nextElementSibling?.scrollIntoView()
        }
      >
        <ArrowDown strokeWidth={1} />
      </button>
    </section>
  );
}
function Letter({ d }: { d: StoryData }) {
  const [open, set] = useState(false);
  return (
    <section className="chapter letter">
      <Reveal>
        <h2>{d.copy.last}</h2>
        <p>{d.copy.more}</p>
      </Reveal>
      <Envelope open={open} />
      {!open ? (
        <button className="primary" onClick={() => set(true)}>
          {d.copy.read}
        </button>
      ) : (
        <article className="sheet hand" role="region" aria-label="Letter">
          <p>{d.body}</p>
          <p>
            {d.copy.sign}
            <br />
            {d.signature ? (
              <span className="signature">
                <Picture src={d.signature} alt={d.author} />
              </span>
            ) : (
              d.author + "."
            )}
          </p>
        </article>
      )}
    </section>
  );
}
export default function Story({ data: d }: { data: StoryData }) {
  const c = d.copy,
    on = d.sections;
  const [name, setName] = useState(-1),
    [secret, set] = useState(""),
    [visits, count] = useState(0),
    [showVisits, toggle] = useState(false),
    [run, again] = useState(0),
    [lockError, report] = useState(false);
  const taps = useRef(0),
    mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current && on.extras && d.eggs.visits) {
      mounted.current = true;
      const key = "visits-" + d.mode;
      const n = Number(remember(key) || 0) + 1;
      remember(key, String(n));
      queueMicrotask(() => count(n));
    }
    const lockTabs = (event: StorageEvent) => {
      if (event.key === "locked-at") location.replace("/");
    };
    window.addEventListener("storage", lockTabs);
    const restore = (e: PageTransitionEvent) => {
      if (e.persisted) location.reload();
    };
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("storage", lockTabs);
    };
  }, [on.extras, d.eggs.visits, d.mode]);
  return (
    <MotionConfig reducedMotion="user">
      <button
        className="lock"
        aria-label="Lock"
        onClick={async () => {
          try {
            const res = await fetch("/session", {
              method: "DELETE",
              headers: { "x-letter": "1" },
            });
            if (res.ok) {
              remember("locked-at", String(Date.now()));
              location.replace("/");
              return;
            }
          } catch {}
          report(true);
        }}
      >
        <LockKeyhole size={17} />
        {lockError && "Retry lock"}
      </button>
      {on.intro && <Intro key={run} d={d} />}
      {c.message && (
        <section className="chapter stationery">
          <Reveal className="sheet hand">
            <span className="stamp" aria-hidden>
              {d.birthday}
            </span>
            <h2>{c.hello}</h2>
            <p>{c.message}</p>
            <p>{c.show}</p>
            <p>{d.author}</p>
          </Reveal>
        </section>
      )}
      {!!d.photos.length && <Album d={d} />}
      {on.timeline && <Timeline d={d} />}
      {!!d.names.length && (
        <section className="chapter names">
          <Reveal>
            <h2>{c.names}</h2>
          </Reveal>
          <div className="tags">
            {d.names.map((n, i) => (
              <button
                aria-pressed={name === i}
                key={i}
                onClick={() => setName(i === name ? -1 : i)}
              >
                {n.name}
              </button>
            ))}
          </div>
          <div className="hand min-h-20" aria-live="polite">
            {name >= 0 && <Reveal key={name}>{d.names[name].note}</Reveal>}
          </div>
          {on.extras && d.eggs.coffee && (
            <button aria-label="Coffee" onClick={() => set("coffee")}>
              <Coffee strokeWidth={1.4} />
            </button>
          )}
        </section>
      )}
      {on.notes && (d.notesMode === "physical" || !!d.notes.length) && (
        <Notes d={d} />
      )}
      <Sound d={d} />
      {!!d.wishes.length && (
        <section className="chapter wishes">
          <Reveal>
            <h2>{c.wishes}</h2>
          </Reveal>
          {d.wishes.map((w, i) => (
            <Reveal className="wish hand" key={i}>
              <span>✧</span>
              {w}
            </Reveal>
          ))}
        </section>
      )}
      {d.body && <Letter d={d} />}
      {on.ending && (
        <section className="scene ending">
          <Flowers />
          <div className="relative">
            {c.end.map((s, i) => (
              <Reveal key={i} delay={i * 1.25}>
                {s}
              </Reveal>
            ))}
            <Reveal delay={3}>
              <h2>
                {c.greeting} <em>{d.nickname}.</em>
              </h2>
            </Reveal>
            <Reveal delay={4}>{c.theme}</Reveal>
            <Reveal delay={5} className="hand">
              {c.yours}
              <br />
              {d.author}.
            </Reveal>
            <Reveal delay={5.5}>
              <div className="flex justify-center items-center gap-3">
                <button
                  className="monogram"
                  disabled={!on.extras || !d.eggs.monogram}
                  onClick={() => {
                    if (
                      on.extras &&
                      d.eggs.monogram &&
                      ++taps.current % 5 === 0
                    )
                      set("monogram");
                  }}
                >
                  {d.monogram}
                </button>
                {on.extras && (d.preview || d.eggs.photo) && (
                  <button aria-label="Little star" onClick={() => set("photo")}>
                    <Star size={16} />
                  </button>
                )}
              </div>
              <button
                className="again"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "instant" });
                  again(run + 1);
                }}
              >
                <RotateCcw size={14} />
                {c.again}
              </button>
              <footer>
                <button
                  disabled={!on.extras || !d.eggs.visits}
                  onClick={() => toggle(!showVisits)}
                >
                  {showVisits
                    ? "Opened " + visits + " times on this device"
                    : c.footer}
                </button>
              </footer>
            </Reveal>
          </div>
        </section>
      )}
      {secret && (
        <Modal close={() => set("")} title="A little secret">
          {secret === "photo" ? (
            <div className="largePhoto">
              <Picture
                src={d.eggs.photo}
                alt={d.eggs.alt}
                label={d.preview ? "[HIDDEN PHOTO]" : ""}
                large
              />
            </div>
          ) : (
            <div className="unfold hand">
              {secret === "coffee" ? d.eggs.coffee : d.eggs.monogram}
            </div>
          )}
        </Modal>
      )}
    </MotionConfig>
  );
}
