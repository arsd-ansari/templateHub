"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/constants/site";
import { Button } from "@/components/ui/button";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </Button>
      {open ? (
        <div className="absolute inset-x-0 top-16 z-50 border-b border-[var(--border)] bg-[var(--background)]">
          <nav className="container grid gap-1 py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-[var(--muted)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/search"
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-[var(--muted)]"
              onClick={() => setOpen(false)}
            >
              Search
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
