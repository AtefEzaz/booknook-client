"use client";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "lamplight" ? "paper" : "lamplight";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button onClick={toggle} className="btn btn-ghost btn-circle" aria-label="Toggle theme">
      <FiMoon size={18} className="block [[data-theme=lamplight]_&]:hidden" />
      <FiSun size={18} className="hidden [[data-theme=lamplight]_&]:block" />
    </button>
  );
}
