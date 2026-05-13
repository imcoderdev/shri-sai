"use client";

const items = [
  "Dental Implants",
  "Root Canal",
  "Crowns & Bridges",
  "Smile Designing",
  "Teeth Whitening",
  "Orthodontics",
  "Pediatric Dentistry",
  "Full Mouth Rehab",
];

export default function Marquee() {
  return (
    <section className="bg-[color:var(--teal)] py-4 text-white">
      <div className="marquee">
        <div className="marquee-track">
          {[...items, ...items].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-4">
              <span className="font-label text-xs tracking-[0.2em]">
                {item}
              </span>
              <span className="text-white/50">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
