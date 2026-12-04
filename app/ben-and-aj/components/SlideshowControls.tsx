import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface Props {
  count: number;
  active: number;
  paused: boolean;
  compactControls?: boolean;
  dotsOnly?: boolean;
  onSelect: (index: number) => void;
  onStep: (direction: number) => void;
  onToggle: () => void;
}

const buttonClass = "grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function SlideshowControls({count,active,paused,compactControls=false,dotsOnly=false,onSelect,onStep,onToggle}: Props) {
  if (dotsOnly) return (
    <div role="group" aria-label="Choose a photograph" className="absolute bottom-20 left-1/2 z-30 flex w-max max-w-[calc(100%-2.5rem)] -translate-x-1/2 flex-wrap justify-center gap-1 text-white">
      {Array.from({length:count},(_,index) => (
        <button key={index} type="button" aria-label={`Show photograph ${index+1}`} aria-current={index===active ? "true" : undefined}
          onClick={()=>onSelect(index)} className="grid h-11 w-6 shrink-0 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <span aria-hidden="true" className={`rounded-full bg-current shadow-[0_1px_4px_#00000080] transition-all motion-reduce:transition-none ${index===active ? "size-2 opacity-100" : "size-1.5 opacity-45"}`} />
        </button>
      ))}
    </div>
  );
  const compact = compactControls || count > 5;
  return <div className={compact
    ? `absolute ${compactControls ? "bottom-20" : "bottom-6"} left-1/2 z-30 flex -translate-x-1/2 items-center rounded-full bg-black/55 px-2 text-white md:bottom-6 md:left-auto md:right-4 md:translate-x-0`
    : "absolute bottom-6 right-4 z-30 flex items-center rounded-full bg-black/45 px-2 text-white"}>
    {compact ? <>
      <button type="button" aria-label="Previous photograph" onClick={()=>onStep(-1)} className={buttonClass}><ChevronLeft size={18} aria-hidden="true" /></button>
      <span aria-label={`Photograph ${active+1} of ${count}`} className="min-w-12 text-center text-xs tabular-nums">{active+1} / {count}</span>
      <button type="button" aria-label="Next photograph" onClick={()=>onStep(1)} className={buttonClass}><ChevronRight size={18} aria-hidden="true" /></button>
    </> : Array.from({length:count},(_,index)=><button key={index} type="button" aria-label={`Show photograph ${index+1}`} aria-current={index===active ? "true" : undefined}
      onClick={()=>onSelect(index)} className={buttonClass}><span aria-hidden="true" className={`size-1.5 rounded-full bg-current ${index===active ? "opacity-100" : "opacity-40"}`} /></button>)}
    <button type="button" aria-label={paused ? "Resume slideshow" : "Pause slideshow"} onClick={onToggle} className={buttonClass}>
      {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
    </button>
  </div>;
}
