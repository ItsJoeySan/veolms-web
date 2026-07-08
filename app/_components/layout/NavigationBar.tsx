"use client";

import Link from "next/link";
import { Button } from "../primitives/Button";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#courses", label: "Courses" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
];

export function NavigationBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-pure-white border-b border-ash">
      <div className="max-w-full mx-auto px-6 md:px-12 lg:px-16">
        <nav className="flex items-center justify-between h-[60px]">
          <Link
            href="/"
            className="text-heading font-[500] text-off-black-ink -tracking-[0.56px]"
          >
            VeoLMS
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-body-sm font-[500] text-off-black-ink hover:text-graphite transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="/register">
              <Button variant="filled" className="text-white">
                Get started
              </Button>
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
            aria-label="Navigation menu"
          >
            <span
              className={`block w-6 h-px bg-off-black-ink transition-transform ${
                mobileOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-off-black-ink transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-off-black-ink transition-transform ${
                mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            />
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-ash bg-pure-white">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-body font-[500] text-off-black-ink hover:text-graphite transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-0 h-px bg-ash my-2" />
            <Link href="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="ghost" className="w-full justify-center">
                Log in
              </Button>
            </Link>
            <Link href="/register" onClick={() => setMobileOpen(false)}>
              <Button variant="filled" className="w-full justify-center text-white">
                Get started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
