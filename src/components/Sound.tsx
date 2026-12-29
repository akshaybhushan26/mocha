import { useRef, useState, useEffect } from "react";
import { Disc3, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Picture, Reveal } from "./Paper";
import type { StoryData } from "@/content";
export default function Sound({ d }: { d: StoryData }) {
  const audio = useRef<HTMLAudioElement>(null),
    video = useRef<HTMLVideoElement>(null),
    resume = useRef(false),
    timer = useRef(0);
  const [playing, set] = useState(false),
    [mute, silence] = useState(false),
    [failed, fail] = useState(false),
    [watching, watch] = useState(false),
    [end, finish] = useState(false),
    [bad, error] = useState(false);
  useEffect(() => () => clearInterval(timer.current), []);
  function fade(up: boolean) {
    const a = audio.current;
    if (!a) return;
    clearInterval(timer.current);
    if (up) {
      a.volume = 0;
      a.play().catch(() => set(false));
    }
    let step = 0;
    timer.current = window.setInterval(() => {
      step++;
      a.volume = (0.55 * (up ? step : 10 - step)) / 10;
      if (step >= 10) {
        clearInterval(timer.current);
        if (!up) a.pause();
      }
    }, 30);
  }
  function stopFilm() {
    watch(false);
    if (resume.current) {
      resume.current = false;
      fade(true);
    }
  }
  const c = d.copy;
  return (
    <>
      {d.sections.music && !failed && (d.music || d.preview) && (
        <div className="player flex items-center">
          {d.music ? (
            <>
              <audio
                preload="none"
                loop
                ref={audio}
                src={d.music}
                muted={mute}
                onPlaying={() => set(true)}
                onPause={() => set(false)}
                onError={() => fail(true)}
              />
              <button
                aria-label={playing ? "Pause music" : "Play music"}
                disabled={watching}
                onClick={() => fade(!playing)}
              >
                <Disc3 className={playing ? "spin" : ""} size={21} />
                {playing ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <span>{d.track}</span>
              <button
                aria-label={mute ? "Unmute" : "Mute"}
                onClick={() => silence(!mute)}
              >
                {mute ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </>
          ) : (
            <small>♪ [BACKGROUND MUSIC]</small>
          )}
        </div>
      )}
      {d.sections.film && (d.preview || d.film) && (!bad || d.preview) && (
        <section className="chapter cinema">
          <Reveal>
            <h2>{c.film}</h2>
          </Reveal>
          <div className="screen">
            {d.film && !bad && (
              <video
                className={watching || end ? "" : "standby"}
                src={d.film}
                preload="none"
                ref={video}
                controls
                playsInline
                onPlay={() => {
                  watch(true);
                  finish(false);
                  if (audio.current && !audio.current.paused) {
                    resume.current = true;
                    clearInterval(timer.current);
                    audio.current.pause();
                  }
                }}
                onEnded={() => {
                  finish(true);
                  stopFilm();
                }}
                onError={() => {
                  error(true);
                  stopFilm();
                }}
              />
            )}
            {!watching && !end && (
              <div className="poster">
                {d.poster && <Picture src={d.poster} alt={c.filmTitle} large />}
                <div className="relative">
                  <h3>{c.filmTitle}</h3>
                  <p>{c.star}</p>
                  <button
                    aria-label="Play film"
                    disabled={!d.film || bad}
                    onClick={() => {
                      watch(true);
                      video.current?.play().catch(() => {
                        error(true);
                        stopFilm();
                      });
                    }}
                  >
                    <Play fill="currentColor" />
                  </button>
                  {d.preview && !d.poster && (
                    <small>[VIDEO POSTER IMAGE]</small>
                  )}
                  {d.preview && (!d.film || bad) && (
                    <small>[CINEMATIC BIRTHDAY VIDEO]</small>
                  )}
                </div>
              </div>
            )}
          </div>
          {end && <Reveal className="credits">{c.credits}</Reveal>}
        </section>
      )}
    </>
  );
}
