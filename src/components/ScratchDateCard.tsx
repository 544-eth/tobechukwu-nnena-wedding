"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

export default function ScratchDateCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 560;
    const height = 220;
    canvas.width = width;
    canvas.height = height;

    // Metallic champagne-gold foil background
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#EBC89A");
    grad.addColorStop(0.45, "#DFAB72");
    grad.addColorStop(0.75, "#E8BE8B");
    grad.addColorStop(1, "#C5894E");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal foil sheen lines
    ctx.strokeStyle = "rgba(255, 248, 236, 0.16)";
    ctx.lineWidth = 2;
    for (let i = -height; i < width + height; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height, height);
      ctx.stroke();
    }

    // Crisp engraved scratch prompt text
    ctx.fillStyle = "#3A160D";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "500 18px sans-serif";
    ctx.fillText("S C R A T C H   T O   R E V E A L", width / 2, height / 2 - 16);

    ctx.font = "italic 24px Georgia, serif";
    ctx.fillStyle = "rgba(58, 22, 13, 0.85)";
    ctx.fillText("the wedding date", width / 2, height / 2 + 20);
  }, [revealed]);

  function scratchAt(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.fill();

    // Check scratched percentage periodically
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 32; // sample every 8th pixel for speed
    const totalSampled = imageData.length / step;
    for (let i = 3; i < imageData.length; i += step) {
      if (imageData[i] < 128) cleared++;
    }
    if (cleared / totalSampled > 0.38) {
      setRevealed(true);
    }
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
        THE DATE
      </p>

      <div className="relative mx-auto mt-6 h-44 w-full max-w-md overflow-hidden rounded-2xl border border-gold-400/35 bg-wine-900/90 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:h-48">
        {/* Revealed Date Underneath */}
        <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
          <div className="inline-flex items-center gap-1.5 text-gold-300/90">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-sans text-[10px] uppercase tracking-[0.3em]">
              Save The Date
            </span>
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 font-editorial text-2xl tracking-wide text-ivory-50 sm:text-3xl">
            {WEDDING_CONFIG.fullDate}
          </p>
          <p className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.28em] text-gold-300">
            {WEDDING_CONFIG.locationDot}
          </p>
        </div>

        {/* Interactive Gold Foil Scratch Canvas */}
        {!revealed && (
          <motion.canvas
            ref={canvasRef}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
            }}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none select-none"
          />
        )}
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-ivory-200/70 underline decoration-gold-400/40 underline-offset-4 transition-colors hover:text-gold-300"
        >
          Or Tap Here To Reveal It
        </button>
      ) : (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 font-serif text-base italic text-gold-200/90"
        >
          We cannot wait to celebrate with you in Abuja!
        </motion.p>
      )}
    </div>
  );
}
