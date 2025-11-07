export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="mx-auto w-[680px] max-w-full">
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-neutral-100">
        <div
          className="absolute left-0 top-0 h-full w-full origin-left bg-orange-500 transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}

