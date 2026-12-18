export default function ColoursOfTheDay() {
  const swatches = [
    {
      name: "ROYAL WINE",
      fill: "linear-gradient(135deg, #8F2246 0%, #6E1635 55%, #4A0C22 100%)",
      ring: "rgba(244, 197, 211, 0.35)",
    },
    {
      name: "IVORY",
      fill: "linear-gradient(135deg, #FDFBF8 0%, #F4ECE1 55%, #E4D7C5 100%)",
      ring: "rgba(255, 255, 255, 0.55)",
    },
    {
      name: "CHAMPAGNE",
      fill: "linear-gradient(135deg, #F2D3A7 0%, #DFAB72 55%, #B87D42 100%)",
      ring: "rgba(244, 223, 193, 0.5)",
    },
  ];

  // Pinked/zigzag bottom edge like tailor's fabric swatches in the screenshots
  const zigzagClip =
    "polygon(0 0, 100% 0, 100% 90%, 91% 100%, 82% 90%, 73% 100%, 64% 90%, 55% 100%, 46% 90%, 37% 100%, 28% 90%, 19% 100%, 10% 90%, 0 100%)";

  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
        COLOURS OF THE DAY
      </p>

      {/* Gold hanging rod */}
      <div className="relative mx-auto mt-8 max-w-sm px-4">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />

        <div className="grid grid-cols-3 gap-4 pt-1 sm:gap-6">
          {swatches.map((swatch) => (
            <div key={swatch.name} className="flex flex-col items-center">
              {/* Swatch card hanging from rod */}
              <div
                style={{
                  background: swatch.fill,
                  clipPath: zigzagClip,
                }}
                className="relative h-28 w-full shadow-[0_14px_28px_rgba(0,0,0,0.45)] sm:h-32"
              >
                {/* Eyelet pin */}
                <span
                  style={{ borderColor: swatch.ring }}
                  className="absolute left-1/2 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border bg-wine-950/75"
                />
                {/* Soft diagonal fabric sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-white/15 to-transparent" />
              </div>

              <span className="mt-4 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-ivory-200/85 sm:text-[11px]">
                {swatch.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-7 font-serif text-lg italic text-ivory-200/80 sm:text-xl">
        Royal Wine, Ivory and Champagne Gold: wear the colours of their day.
      </p>
    </div>
  );
}
