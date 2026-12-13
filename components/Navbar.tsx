"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiMenu } from "react-icons/fi";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/", label: "Home" },
    { href: "/books", label: "All Books" },
    ...(session
      ? [
          { href: "/add-book", label: "Add Book" },
          { href: "/my-books", label: "My Books" },
          { href: "/my-borrows", label: "My Borrows" },
        ]
      : []),
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeMenu = () => (document.activeElement as HTMLElement | null)?.blur();

  const logout = async () => {
    closeMenu();
    await authClient.signOut();
    toast.success("You've been logged out.");
    router.push("/");
  };

  const linkClass = (href: string) =>
    isActive(href) ? "font-semibold text-primary underline decoration-brass decoration-2 underline-offset-8" : "";

  return (
    <header className="sticky top-0 z-40 border-b border-brass/50 bg-base-100/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle" aria-label="Menu">
              <FiMenu size={20} />
            </div>
            <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-52 rounded-box border border-brass/50 bg-base-100 p-2 shadow">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={closeMenu} className={linkClass(l.href)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <Logo />
        </div>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`text-sm uppercase tracking-wider hover:text-primary ${linkClass(l.href)}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? (
            <span className="loading loading-spinner loading-sm" />
          ) : session ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="avatar cursor-pointer" aria-label="Account menu">
                <div className="w-10 rounded-full border-2 border-brass">
                  {session.user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={session.user.image} alt={session.user.name} referrerPolicy="no-referrer" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center bg-primary font-display text-primary-content">
                      {session.user.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-56 rounded-box border border-brass/50 bg-base-100 p-2 shadow">
                <li className="menu-title text-base-content">{session.user.name}</li>
                <li><Link href="/profile" onClick={closeMenu}>My Profile</Link></li>
                <li><button onClick={logout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
