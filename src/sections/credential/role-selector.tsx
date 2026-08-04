"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { ROLES, type CredentialRole } from "./types";
import { cn } from "@/lib/utils";

interface Props {
  value: CredentialRole;
  onChange: (role: CredentialRole) => void;
}

export function RoleSelector({ value, onChange }: Props) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-full items-center justify-between rounded-xl border-2 border-white/20 bg-white/5 px-4 text-left text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30"
      >
        <span className="text-sm font-medium">{value}</span>
        <ChevronDown className={cn("h-4 w-4 text-white/60 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border-2 border-primary bg-card shadow-2xl">
          {ROLES.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                onChange(role);
                setOpen(false);
              }}
              className={cn(
                "flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted",
                value === role && "bg-primary/10 font-bold text-primary"
              )}
            >
              {role}
              {value === role && <Check className="h-4 w-4 text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
