import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">
        <div className="text-[10px] uppercase tracking-[0.18em] text-emerald-400/80 mb-2">
          404
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 mb-2">
          We can't find that page.
        </h1>
        <p className="text-sm text-zinc-500 mb-6">
          The page may have moved, or it never existed in the first place.
        </p>
        <Button asChild variant="primary" size="sm">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
