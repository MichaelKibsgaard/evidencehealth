import Link from 'next/link';

export default function BackButton({ href }: { href: string }) {
  return (
    <Link href={href}>
      <button
        type="button"
        className="font-mediumbold hover:bg-neutral-25 active:bg-neutral-25 flex items-center justify-center gap-1 rounded-lg px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-0 h-9 text-base -ml-2 md:-ml-0"
      >
        <div className="object-contain" style={{ width: '18px', height: '18px' }}>
          <svg width="100%" height="100%" viewBox="0 0 24 24" className="fill-neutral-900 transition-colors">
            <path d="M16.1705 4.4545C16.6098 4.89384 16.6098 5.60616 16.1705 6.0455L10.216 12L16.1705 17.9545C16.6098 18.3938 16.6098 19.1062 16.1705 19.5455C15.7312 19.9848 15.0188 19.9848 14.5795 19.5455L7.8295 12.7955C7.39017 12.3562 7.39017 11.6438 7.8295 11.2045L14.5795 4.4545C15.0188 4.01517 15.7312 4.01517 16.1705 4.4545Z" />
          </svg>
        </div>
        Back
      </button>
    </Link>
  );
}

