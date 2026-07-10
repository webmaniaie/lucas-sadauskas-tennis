"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: boolean;
  loading?: boolean;
};

export default function MagneticButton({
  children,
  className,
  icon = true,
  loading = false,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      className={cn(
        "magnetic-button inline-flex items-center justify-center gap-3 px-6 py-3 text-sm",
        className
      )}
      data-cursor-label="Go"
      onMouseMove={(event) => {
        const button = ref.current;
        if (button) {
          const rect = button.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          button.style.transform = `translate(${x * 0.12}px, ${y * 0.22}px)`;
        }
        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        if (ref.current) {
          ref.current.style.transform = "translate(0, 0)";
        }
        onMouseLeave?.(event);
      }}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      <span>{children}</span>
      {icon && !loading ? <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> : null}
    </button>
  );
}
