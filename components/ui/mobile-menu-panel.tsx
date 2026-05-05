"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type MobileMenuPanelProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  titleId?: string;
};

export function MobileMenuPanel({
  open,
  onClose,
  children,
  className,
  titleId = "mobile-menu-title",
}: MobileMenuPanelProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[200] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.button
            type="button"
            key="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={onClose}
          />
          <motion.nav
            key="mobile-menu-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className={cn(
              "absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-border bg-background p-6 shadow-lg",
              className,
            )}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <p id={titleId} className="text-sm font-semibold tracking-widest text-foreground">
                Menu
              </p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-2 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="flex flex-col gap-0.5">{children}</div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
