import { BRAND_NAME } from "@/components/brand/constants";
import { Logo } from "@/components/brand/logo";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 px-4 py-8 sm:flex-row sm:justify-between">
        <Logo />
        <p className="text-sm text-muted-foreground">© {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
