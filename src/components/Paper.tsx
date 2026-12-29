import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  Flower2,
  Camera,
  CloudMoon,
  Shell,
  Feather,
  Sun,
} from "lucide-react";
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={"reveal " + className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -4% 0px" }}
      transition={{ duration: 0.8, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
export function Modal({
  children,
  close,
  title,
  step,
}: {
  children: React.ReactNode;
  close: () => void;
  title: string;
  step?: (d: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step?.(1);
        if (e.key === "ArrowLeft") step?.(-1);
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 55) step?.(dx > 0 ? 1 : -1);
      }}
    >
      <div className="modalBody">
        <button aria-label="Close" className="close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Picture({
  src,
  alt,
  label = "",
  index = 0,
  large = false,
}: {
  src: string;
  alt: string;
  label?: string;
  index?: number;
  large?: boolean;
}) {
  const [error, setError] = useState(false);
  const Icon = [Flower2, Camera, CloudMoon, Shell, Feather, Sun][index % 6];
  return src && !error ? (
    <Image
      alt={alt}
      src={src}
      fill
      sizes={large ? "100vw" : "(max-width:700px) 80vw, 33vw"}
      loader={({ src, width }) =>
        src +
        "?w=" +
        ([384, 640, 960, 1600, 2048].find((w) => w >= width) || 2048)
      }
      onError={() => setError(true)}
    />
  ) : (
    <span className="blank">
      <Icon size={48} strokeWidth={0.85} />
      {label}
    </span>
  );
}
export function remember(key: string, value?: string) {
  try {
    if (value !== undefined) localStorage.setItem(key, value);
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
