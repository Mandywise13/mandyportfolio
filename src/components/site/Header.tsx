import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navigation, profile } from "@/content/site";

export function BrandMark() {
  return (
    <Link to="/" hash="home" className="flex min-w-0 items-center gap-3">
      <img
        src="/favicon.svg"
        alt=""
        width={36}
        height={36}
        className="size-9 shrink-0 rounded-xl ring-1 ring-on-navy/15"
      />
      <span className="truncate font-display text-lg font-semibold text-on-navy">
        {profile.name}
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-on-navy/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 xl:flex xl:justify-between">
        <BrandMark />
        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="rounded-full px-3 py-2 text-sm text-on-navy-muted transition-colors hover:text-cyan"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/" hash="contact" className="group hidden items-center sm:inline-flex">
            <span className="inline-flex h-10 items-center rounded-full bg-cyan px-5 text-sm font-semibold text-navy transition-colors group-hover:bg-on-navy">
              Let's Talk
            </span>
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-cyan text-navy transition-all group-hover:translate-x-1 group-hover:bg-on-navy">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-10 items-center justify-center rounded-full border border-on-navy/20 text-on-navy xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="border-on-navy/10 bg-navy text-on-navy"
            >
              <SheetTitle className="px-6 pt-6 font-display text-on-navy">Menu</SheetTitle>
              <nav aria-label="Mobile" className="flex flex-col px-3">
                {navigation.map((item) => (
                  <Link
                    key={item.hash}
                    to="/"
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-lg text-on-navy transition-colors hover:bg-on-navy/5 hover:text-cyan"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
