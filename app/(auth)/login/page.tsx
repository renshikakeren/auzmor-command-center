"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Activity, ShieldCheck } from "lucide-react";
import { AuzmorLogo } from "@/components/shared/auzmor-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [email, setEmail] = React.useState("admin@auzmor-demo.com");
  const [password, setPassword] = React.useState("••••••••••");
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 700);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* left: branding */}
      <div className="relative hidden overflow-hidden border-r border-white/[0.04] bg-[#070708] lg:flex lg:flex-col lg:justify-between p-12">
        <div className="absolute inset-0 grid-bg opacity-[0.18]" />
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-black/[0.06]">
            <AuzmorLogo className="h-6 w-6" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight text-zinc-50">
              Auzmor
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-emerald-400/80">
              Command Center
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative space-y-8"
        >
          <h1 className="max-w-md text-5xl font-semibold tracking-tight leading-[1.05] text-gradient">
            The operating system for project delivery.
          </h1>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            AI-powered visibility into every project, deliverable, and blocker —
            tuned for leadership, built for execution.
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-md">
            {[
              { icon: Activity, label: "Live operational signal" },
              { icon: Sparkles, label: "AI-powered insights" },
              { icon: ShieldCheck, label: "Executive visibility" },
            ].map((f) => (
              <div
                key={f.label}
                className="glass rounded-xl p-3.5 flex flex-col gap-2"
              >
                <f.icon className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-[11px] leading-tight text-zinc-300">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative text-[11px] text-zinc-600">
          Trusted by operations leadership across Auzmor, MagicBooks, Metro Madison, Athos1.
        </div>
      </div>

      {/* right: form */}
      <div className="relative flex items-center justify-center px-6 py-12 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm space-y-7"
        >
          <div className="space-y-2">
            <div className="text-[10px] uppercase tracking-[0.18em] text-emerald-400/80">
              Sign In
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
              Welcome back.
            </h2>
            <p className="text-sm text-zinc-500">
              Continue to the operations command center.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Work email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Continue"}
              {!loading && <ArrowRight className="h-3.5 w-3.5" />}
            </Button>
          </form>

          <div className="text-[11px] text-zinc-600 text-center">
            Demo mode — any credentials accepted.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
