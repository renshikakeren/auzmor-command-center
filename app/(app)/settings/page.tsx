"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  UserRound,
  Palette,
  Bell,
  KeyRound,
  Database,
  RotateCw,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStore, useStoreApi } from "@/lib/store";

export default function SettingsPage() {
  const me = useStore((s) => s.currentUser);
  const api = useStoreApi();
  const [name, setName] = React.useState(me.full_name);
  const [email, setEmail] = React.useState(me.email);
  const [emailEod, setEmailEod] = React.useState(true);
  const [emailBlockers, setEmailBlockers] = React.useState(true);
  const [emailDigest, setEmailDigest] = React.useState(false);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Settings"
        title="Workspace Settings"
        description="Profile, theme, notifications, integrations, and demo data."
      />

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">
            <UserRound className="h-3 w-3 mr-1.5" /> Profile
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="h-3 w-3 mr-1.5" /> Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-3 w-3 mr-1.5" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="api">
            <KeyRound className="h-3 w-3 mr-1.5" /> API & Integrations
          </TabsTrigger>
          <TabsTrigger value="data">
            <Database className="h-3 w-3 mr-1.5" /> Data
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <GlassCard className="p-6 max-w-xl">
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">
              Personal information
            </h3>
            <p className="text-[11px] text-zinc-500 mb-4">
              How you appear to the rest of the team.
            </p>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label>Full name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Role</Label>
                <Input value={me.role} disabled />
              </div>
              <div className="flex justify-end pt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => toast.success("Profile updated.")}
                >
                  Save changes
                </Button>
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="appearance">
          <GlassCard className="p-6 max-w-xl">
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">
              Theme & density
            </h3>
            <p className="text-[11px] text-zinc-500 mb-4">
              Dark mode is the default. Light mode is available but the experience is tuned for dark.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-white/[0.04] p-3">
                <div>
                  <div className="text-sm text-zinc-200">Dark mode</div>
                  <div className="text-[11px] text-zinc-500">
                    Recommended for the executive aesthetic.
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.04] p-3">
                <div>
                  <div className="text-sm text-zinc-200">Compact density</div>
                  <div className="text-[11px] text-zinc-500">
                    Smaller spacing in tables and lists.
                  </div>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.04] p-3">
                <div>
                  <div className="text-sm text-zinc-200">Reduce motion</div>
                  <div className="text-[11px] text-zinc-500">
                    Respect the system setting automatically.
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="notifications">
          <GlassCard className="p-6 max-w-xl">
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">
              Operational alerts
            </h3>
            <p className="text-[11px] text-zinc-500 mb-4">
              Decide which signals you want delivered to your inbox.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-white/[0.04] p-3">
                <div>
                  <div className="text-sm text-zinc-200">
                    Missing EOD reminder
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    7pm local on weekdays.
                  </div>
                </div>
                <Switch
                  checked={emailEod}
                  onCheckedChange={setEmailEod}
                />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.04] p-3">
                <div>
                  <div className="text-sm text-zinc-200">New blocker opened</div>
                  <div className="text-[11px] text-zinc-500">
                    Critical and High severity only.
                  </div>
                </div>
                <Switch
                  checked={emailBlockers}
                  onCheckedChange={setEmailBlockers}
                />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.04] p-3">
                <div>
                  <div className="text-sm text-zinc-200">Weekly digest</div>
                  <div className="text-[11px] text-zinc-500">
                    Monday morning, AI-summarized.
                  </div>
                </div>
                <Switch
                  checked={emailDigest}
                  onCheckedChange={setEmailDigest}
                />
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="api">
          <GlassCard className="p-6 max-w-xl">
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">
              API & Integrations
            </h3>
            <p className="text-[11px] text-zinc-500 mb-4">
              Connect Slack, GitHub, Linear, and other operational tools.
            </p>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label>Personal API token</Label>
                <Input value="••••••••••••••••••••••••" readOnly />
              </div>
              <div className="space-y-1.5">
                <Label>Supabase URL</Label>
                <Input
                  defaultValue={
                    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "Not configured"
                  }
                  readOnly
                />
              </div>
              <div className="space-y-1.5">
                <Label>OpenAI key</Label>
                <Input placeholder="sk-..." />
                <p className="text-[10px] text-zinc-600">
                  Optional — AI features run on pre-generated content if a key
                  isn't provided.
                </p>
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="data">
          <GlassCard className="p-6 max-w-xl">
            <h3 className="text-sm font-semibold text-zinc-100 mb-1">
              Demo data
            </h3>
            <p className="text-[11px] text-zinc-500 mb-4">
              Local edits are persisted in your browser. Reset to restore the
              seeded scenario.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                api.reset();
                toast.success("Demo data reset.");
              }}
            >
              <RotateCw className="h-3 w-3" />
              Reset demo data
            </Button>
            <div className="mt-6 pt-6 border-t border-white/[0.04]">
              <div className="text-xs font-medium text-zinc-200 mb-1">
                Seed Supabase (production)
              </div>
              <p className="text-[11px] text-zinc-500 mb-3">
                POST <code className="rounded bg-white/[0.04] px-1.5 py-0.5">/api/seed</code> to populate a connected Supabase project with the same demo data.
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={async () => {
                  try {
                    const r = await fetch("/api/seed", { method: "POST" });
                    if (r.ok) toast.success("Seed posted to Supabase.");
                    else toast.error("Seed failed — check Supabase env.");
                  } catch {
                    toast.error("Seed failed — check network.");
                  }
                }}
              >
                Seed Supabase
              </Button>
            </div>
          </GlassCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
