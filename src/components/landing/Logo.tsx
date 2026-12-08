import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative size-9 shrink-0 overflow-hidden rounded-[10px] bg-[#054769] shadow-[0_0_0_1px_rgba(106,232,181,0.24),0_4px_12px_-5px_rgba(5,71,105,0.5)]">
        <Image src="/favicon/icon-192.png" alt="" fill sizes="36px" className="object-cover" />
      </span>
      {compact ? (
        <span className="sr-only">EduMind</span>
      ) : (
        <span className="text-[19px] font-semibold tracking-[-0.03em] text-ink">
          Edu<span className="text-brand-ink">Mind</span>
        </span>
      )}
    </span>
  );
}
