import { cn } from "@/lib/utils";
import { Lotus } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <span className="font-headline text-xl font-bold tracking-wide">
        Artur França
      </span>
    </div>
  );
}
