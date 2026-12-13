import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect x="3" y="5" width="6" height="22" rx="1" className="fill-primary" />
        <rect x="11" y="3" width="6" height="24" rx="1" className="fill-secondary" />
        <rect x="19" y="7" width="6" height="20" rx="1" className="fill-brass" />
        <rect x="2" y="27" width="26" height="2" className="fill-base-content" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight">BookNook</span>
    </Link>
  );
}
