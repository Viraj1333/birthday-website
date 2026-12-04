export default function Moon({ className = 'right-[8%] top-[9%]' }) {
  return (
    <div className={`pointer-events-none absolute h-24 w-24 sm:h-32 sm:w-32 md:h-40 md:w-40 ${className}`} aria-hidden>
      <div
        className="glow-pulse absolute -inset-[120%] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,232,196,0.32) 0%, rgba(255,210,230,0.12) 35%, transparent 65%)' }}
      />
      <div className="moon h-full w-full rounded-full" />
    </div>
  );
}
