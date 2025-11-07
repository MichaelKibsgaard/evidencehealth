export default function NourishLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg 
      height="100%" 
      width="100%" 
      viewBox="0 0 40 40" 
      className={`object-contain ${className}`}
    >
      <circle cx="20" cy="20" r="20" fill="#F26533" />
      <circle cx="12.6" cy="20.6" r="8" fill="#fff" />
      <circle cx="26.6" cy="13.2" r="6" fill="#fff" />
      <circle cx="26.1" cy="26.1" r="5.4" fill="#fff" />
    </svg>
  );
}

