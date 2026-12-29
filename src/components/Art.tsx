import Image from "next/image";
export function Flowers() {
  return (
    <div className="flowers" aria-hidden>
      {[
        ["left", "sunflowers", 1087],
        ["right", "flora", 1002],
      ].map(([side, flower, height]) => (
        <Image
          key={side}
          src={`/${flower}.webp`}
          className={`spray ${side}`}
          width={720}
          height={Number(height)}
          alt=""
          sizes="(max-width:600px) 44vw, 30vw"
          priority
        />
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <i
          key={i}
          style={{
            left:
              [4, 28, 77, 11, 90, 20, 70, 93, 6, 97, 97, 59, 43, 86, 16][i] +
              "%",
            top: ((i * 53) % 94) + 3 + "%",
            animationDelay: -i * 1.3 + "s",
          }}
        >
          {i % 3 ? "✦" : "✧"}
        </i>
      ))}
    </div>
  );
}
export function Envelope({ open = false }: { open?: boolean }) {
  return (
    <div className={"envelope " + (open ? "opening" : "")}>
      <div className="flap" />
      <span>♡</span>
      <Image
        src="/mail.webp"
        width="980"
        height="626"
        sizes="380px"
        priority
        alt="An ivory envelope sealed with a blue wax heart"
      />
    </div>
  );
}
