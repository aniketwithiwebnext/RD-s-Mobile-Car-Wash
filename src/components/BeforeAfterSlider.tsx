import React, { useState, useRef, useEffect } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";

interface SliderProps {
  beforeUrl: string;
  afterUrl: string;
  title: string;
  category: string;
  description: string;
}

export const BeforeAfterSlider: React.FC<SliderProps> = ({
  beforeUrl,
  afterUrl,
  title,
  category,
  description
}) => {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const move = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    move(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    move(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  const handleStart = () => {
    isDragging.current = true;
  };

  return (
    <div className="rounded-xl overflow-hidden bg-brand-dark-900 border border-white/10 p-4 font-sans text-white">
      {/* Category Header */}
      <div className="flex justify-between items-center mb-3">
        <span className="px-2 py-0.5 rounded bg-brand-blue-500/15 text-brand-blue-400 font-mono text-[9px] uppercase tracking-wider">
          {category}
        </span>
        <span className="text-[10px] text-gray-500 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-brand-blue-400" />
          Drag slider to inspect
        </span>
      </div>

      {/* Main Container */}
      <div
        ref={containerRef}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
        onMouseMove={(e) => isDragging.current && move(e.clientX)}
        onTouchMove={(e) => isDragging.current && move(e.touches[0].clientX)}
        className="relative w-full h-[240px] sm:h-[300px] select-none overflow-hidden rounded-lg cursor-ew-resize border border-white/5"
      >
        {/* Before Layer (Bottom) */}
        <img
          src={beforeUrl}
          alt="Before detailing status"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-75"
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-red-500/80 backdrop-blur-md text-[10px] font-bold font-mono uppercase tracking-wider text-white">
          Dirty Before
        </div>

        {/* After Layer (Top, Width clipped dynamically) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={afterUrl}
            alt="After detailing status"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
          />
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-emerald-500/80 backdrop-blur-md text-[10px] font-bold font-mono uppercase tracking-wider text-white whitespace-nowrap">
            Mirrored After
          </div>
        </div>

        {/* Slider Center Grabber line & button */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-silver-500/80 cursor-ew-resize"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-linear-to-r from-brand-blue-500 to-brand-blue-600 text-white flex items-center justify-center shadow-lg border border-white/20 select-none cursor-grab active:cursor-grabbing">
            <ArrowLeftRight className="w-4 h-4 rotate-0" />
          </div>
        </div>
      </div>

      {/* Footer Text Details */}
      <div className="mt-3">
        <h5 className="font-display font-semibold text-sm text-white">{title}</h5>
        <p className="text-xs text-gray-400 mt-1 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
