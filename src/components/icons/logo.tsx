import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground p-2", className)}>
      <span className="font-headline text-xl font-bold tracking-wide">
        Artur França
      </span>
    </div>
  );
}
