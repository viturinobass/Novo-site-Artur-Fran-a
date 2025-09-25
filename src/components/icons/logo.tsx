import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary-foreground"
      >
        <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22Z" />
        <path d="M12 2C14.5013 4.47148 15.6593 7.68721 15.4851 11.2C15.2894 15.1437 13.5639 18.2594 12 22" />
        <path d="M12 2C9.49872 4.47148 8.34073 7.68721 8.51488 11.2C8.71063 15.1437 10.4361 18.2594 12 22" />
        <path d="M2 12H22" />
      </svg>
      <span className="font-headline text-xl font-bold tracking-wide">
        Zenith Yoga
      </span>
    </div>
  );
}
