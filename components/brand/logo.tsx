import { LogoMark } from "@/components/brand/logo-mark";
import { BRAND_NAME } from "@/components/brand/constants";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-7 shrink-0" />
      <span className="text-lg font-semibold tracking-tight">{BRAND_NAME}</span>
    </span>
  );
}
