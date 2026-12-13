import Link from "next/link";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";
import Logo from "./Logo";

export default function Footer() {
  const socials = [
    { icon: FaXTwitter, href: "https://x.com", label: "X" },
    { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
    { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  ];
  return (
    <footer className="mt-20 border-t border-brass/50 bg-base-200">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-base-content/70">
            A small library run by its readers. Shelve a book, borrow one for
            two weeks, hand it back.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary">
            Visit the desk
          </h3>
          <ul className="space-y-1 text-sm text-base-content/80">
            <li>hello@booknook.com</li>
            <li>+880 1772-83 9263</li>
            <li>House 285/b, Block E, Bashundhara R/A, Dhaka</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary">
            Follow along
          </h3>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center border border-brass text-base-content hover:bg-primary hover:text-primary-content"
              >
                <Icon size={16} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-brass/40 py-4 text-center font-mono text-xs text-base-content/60">
        © 2026 BookNook. All rights reserved. Developed by{" "}
        <Link
          href="https://atef-akbar-ezaz.vercel.app"
          target="_blank"
          className="text-primary hover:underline"
        >
          Md. Atef Akbar Ezaz
        </Link>
      </div>
    </footer>
  );
}
