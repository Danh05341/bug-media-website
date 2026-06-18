import { cn } from "@/lib/utils"
import Image from "next/image"

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v3" />
          <path d="M8 6h8l1 4a5 5 0 0 1-5 5h-0a5 5 0 0 1-5-5l1-4Z" />
          <path d="M5 11H3M21 11h-2M6 16l-2 2M18 16l2 2M9 20l-1 1M15 20l1 1" />
        </svg>
      </span>
      <span className="font-heading text-lg font-bold tracking-tight">
        Bug<span className="text-primary">Media</span>
      </span>
    </div>
  )
}
