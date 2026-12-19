"use client";

import QRCode from "qrcode";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { PUBLIC_API_URL } from "@/lib/api";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, Input, Select, Textarea } from "@/components/ui/Field";
import { cn } from "@/components/ui/cn";
import { api, ApiError, say } from "./api";

type Role = "ADMIN" | "STAFF" | "EDITOR";
type Me = { email: string; role: Role; setupRequired: boolean };
const BRANCHES = ["Kozhikode", "Thrissur"];

/**
 * IGCC admin (admin.igcc.in): enquiries, courses and batches, users.
 * Every action goes through the API, which checks the session, 2FA and role.
 */
export function AdminApp() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const load = useCallback(() => {
    api<Me>("/auth/me").then(setMe, () => setMe(null));
  }, []);
  useEffect(load, [load]);

  if (!PUBLIC_API_URL) return <Shell><Card><p>The admin needs the IGCC API. Set NEXT_PUBLIC_API_URL.</p></Card></Shell>;
  if (me === undefined) return <Shell><p className="text-muted">Loading…</p></Shell>;
  if (me === null) return <Shell><Login onDone={load} /></Shell>;
  if (me.setupRequired) return <Shell me={me} onLogout={() => setMe(null)}><TwoFactor onDone={load} /></Shell>;
  return <Shell me={me} onLogout={() => setMe(null)}><Workspace me={me} /></Shell>;
}

function Shell({ me, onLogout, children }: { me?: Me; onLogout?: () => void; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-white">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo height={32} fluid className="w-[140px]" />
            <span className="rounded-full bg-navy-50 px-3 py-1 text-sm text-navy-700">Admin</span>
          </div>
          {me && (
            <div className="flex items-center gap-4 text-sm">
              <span className="hidden text-muted sm:inline">
                {me.email} · {me.role.toLowerCase()}
              </span>
              <button
                className="font-medium text-navy-900 underline underline-offset-4"
                onClick={async () => {
                  await api("/auth/logout", { method: "POST" }).catch(() => undefined);
                  onLogout?.();
                }}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="container-site py-10">{children}</main>
    </div>
  );
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-3xl bg-white p-6 shadow-[0_12px_32px_-24px_rgb(7_31_54/0.35)] sm:p-8", className)}>{children}</div>;
}

function Login({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await api("/auth/login", { method: "POST", body: { email: f.get("email"), password: f.get("password"), code: String(f.get("code") || "") || undefined } });
      onDone();
    } catch (err) {
      setError(say(err));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Card className="mx-auto max-w-md">
      <h1 className="font-display text-3xl text-navy-950">Sign in</h1>
      <form onSubmit={submit} className="mt-6 grid gap-5">
        <Field id="email" label="Email" required>
          <Input id="email" name="email" type="email" autoComplete="username" required />
        </Field>
        <Field id="password" label="Password" required>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </Field>
        <Field id="code" label="Authenticator code" hint="The 6-digit code from your app, once 2FA is set up.">
          <Input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={8} />
        </Field>
        {error && <p role="alert" className="text-sm font-medium text-ink">{error}</p>}
        <Button type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
      </form>
    </Card>
  );
}

function TwoFactor({ onDone }: { onDone: () => void }) {
  const [setup, setSetup] = useState<{ secret: string; uri: string; qr: string } | null>(null);
  const [error, setError] = useState("");
  const start = async () => {
    try {
      const s = await api<{ secret: string; uri: string }>("/auth/2fa/setup", { method: "POST" });
      setSetup({ ...s, qr: await QRCode.toDataURL(s.uri, { margin: 1, width: 220 }) });
    } catch (e) {
      setError(say(e));
    }
  };
  const enable = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api("/auth/2fa/enable", { method: "POST", body: { code: new FormData(e.currentTarget).get("code") } });
      onDone();
    } catch (err) {
      setError(say(err));
    }
  };
  return (
    <Card className="mx-auto max-w-lg">
      <h1 className="font-display text-3xl text-navy-950">Set up two-step sign-in</h1>
      <p className="mt-3 text-navy-800">Every admin account needs an authenticator app, such as Google Authenticator or Microsoft Authenticator.</p>
      {!setup ? (
        <div className="mt-6"><Button onClick={start}>Start</Button></div>
      ) : (
        <form onSubmit={enable} className="mt-6 grid gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={setup.qr} alt="QR code to scan with your authenticator app" width={220} height={220} className="rounded-xl" />
          <p className="text-sm text-muted">
            Cannot scan? Enter this key: <span className="font-mono break-all text-navy-950">{setup.secret}</span>
          </p>
          <Field id="totp" label="Code from the app" required>
            <Input id="totp" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={8} required />
          </Field>
          <Button type="submit">Turn on 2FA</Button>
        </form>
      )}
      {error && <p role="alert" className="mt-4 text-sm font-medium text-ink">{error}</p>}
    </Card>
  );
}

function Workspace({ me }: { me: Me }) {
  const tabs = [
    { id: "enquiries", label: "Enquiries", roles: ["ADMIN", "STAFF"] },
    { id: "courses", label: "Courses and batches", roles: ["ADMIN", "EDITOR"] },
    { id: "users", label: "Users", roles: ["ADMIN"] },
  ].filter((t) => t.roles.includes(me.role));
  const [tab, setTab] = useState(tabs[0]?.id);
  return (
    <>
      <nav aria-label="Admin sections" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} aria-current={tab === t.id ? "page" : undefined}
            className={cn("h-11 rounded-full px-5 text-[0.9375rem]", tab === t.id ? "bg-navy-900 text-white" : "bg-white text-navy-900")}>
            {t.label}
          </button>
        ))}
      </nav>
      <div className="mt-8">
        {tab === "enquiries" && <Enquiries />}
        {tab === "courses" && <Courses />}
        {tab === "users" && <Users me={me} />}
      </div>
    </>
  );
}

type Enquiry = { id: string; type: string; status: string; name: string; phone: string; email: string | null; branch: string; topic: string | null; message: string | null; note: string | null; createdAt: string };
const STATUSES = ["NEW", "IN_PROGRESS", "CLOSED", "SPAM"];
const label = (s: string) => s.charAt(0) + s.slice(1).toLowerCase().replace("_", " ");
const when = (d: string) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

function Enquiries() {
  const [filters, setFilters] = useState({ status: "NEW", type: "", branch: "" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: Enquiry[]; total: number; pages: number } | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page), ...Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) });
    api<{ items: Enquiry[]; total: number; pages: number }>(`/admin/enquiries?${q}`).then(setData, (e) => setError(say(e)));
  }, [filters, page]);
  useEffect(load, [load]);

  const update = async (id: string, body: { status?: string; note?: string }) => {
    try {
      await api(`/admin/enquiries/${id}`, { method: "PATCH", body });
      load();
    } catch (e) {
      setError(say(e));
    }
  };

  return (
    <div className="grid gap-6">
      <Card className="grid gap-4 sm:grid-cols-3">
        {([["status", STATUSES], ["type", ["GENERAL", "ADMISSION", "BUSINESS"]], ["branch", BRANCHES]] as const).map(([k, opts]) => (
          <Field key={k} id={`f-${k}`} label={label(k)}>
            <Select id={`f-${k}`} value={filters[k]} onChange={(e) => { setPage(1); setFilters({ ...filters, [k]: e.target.value }); }}>
              <option value="">All</option>
              {opts.map((o) => <option key={o} value={o}>{k === "branch" ? o : label(o)}</option>)}
            </Select>
          </Field>
        ))}
      </Card>
      {error && <p role="alert" className="text-sm font-medium text-ink">{error}</p>}
      {data && <p className="text-sm text-muted">{data.total} enquiries</p>}
      {data?.items.map((e) => (
        <Card key={e.id}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-display text-2xl text-navy-950">{e.name}</p>
              <p className="mt-1 text-sm text-muted">{label(e.type)} · {e.branch} · {when(e.createdAt)}</p>
            </div>
            <Select aria-label="Status" value={e.status} onChange={(ev) => update(e.id, { status: ev.target.value })} className="w-44">
              {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </Select>
          </div>
          <p className="mt-4 text-navy-900">
            <a href={`tel:${e.phone.replace(/[^+0-9]/g, "")}`} className="font-medium underline underline-offset-4">{e.phone}</a>
            {e.email && <> · <a href={`mailto:${e.email}`} className="underline underline-offset-4">{e.email}</a></>}
          </p>
          {e.topic && <p className="mt-2 text-sm text-muted">About: {e.topic}</p>}
          {e.message && <p className="mt-3 whitespace-pre-wrap text-navy-900">{e.message}</p>}
          <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(ev) => { ev.preventDefault(); update(e.id, { note: String(new FormData(ev.currentTarget).get("note") ?? "") }); }}>
            <Input name="note" aria-label="Internal note" placeholder="Internal note" defaultValue={e.note ?? ""} />
            <Button type="submit" variant="secondary">Save note</Button>
          </form>
        </Card>
      ))}
      {data && data.pages > 1 && (
        <div className="flex items-center gap-3">
          <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="text-sm text-muted">Page {page} of {data.pages}</span>
          <Button variant="secondary" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}

type Batch = { id: string; branch: string; startDate: string; seats: number | null; status: string };
type Course = { id: string; slug: string; name: string; summary: string; learn: string[]; duration: string | null; fee: string | null; eligibility: string | null; published: boolean; batches: Batch[] };

function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => {
    api<Course[]>("/admin/courses").then(setCourses, (e) => setMsg(say(e)));
  }, []);
  useEffect(load, [load]);
  const run = async (fn: () => Promise<unknown>, done: string) => {
    try {
      await fn();
      setMsg(done);
      load();
    } catch (e) {
      setMsg(say(e));
    }
  };

  return (
    <div className="grid gap-6">
      {msg && <p role="status" className="text-sm font-medium text-navy-900">{msg}</p>}
      {courses.map((c) => (
        <Card key={c.id}>
          <form
            className="grid gap-4 md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const v = (k: string) => String(f.get(k) ?? "").trim() || null;
              run(() => api(`/admin/courses/${c.id}`, { method: "PATCH", body: {
                name: v("name") ?? c.name, summary: v("summary") ?? c.summary,
                learn: String(f.get("learn") ?? "").split("\n").map((s) => s.trim()).filter(Boolean),
                duration: v("duration"), fee: v("fee"), eligibility: v("eligibility"), published: f.get("published") === "on",
              } }), `Saved ${c.name}.`);
            }}
          >
            <Field id={`n-${c.id}`} label="Name" required><Input id={`n-${c.id}`} name="name" defaultValue={c.name} /></Field>
            <Field id={`d-${c.id}`} label="Duration"><Input id={`d-${c.id}`} name="duration" defaultValue={c.duration ?? ""} placeholder="e.g. 3 months" /></Field>
            <Field id={`s-${c.id}`} label="Summary" required className="md:col-span-2"><Input id={`s-${c.id}`} name="summary" defaultValue={c.summary} /></Field>
            <Field id={`f-${c.id}`} label="Fee"><Input id={`f-${c.id}`} name="fee" defaultValue={c.fee ?? ""} placeholder="e.g. ₹ 45,000 including GST" /></Field>
            <Field id={`e-${c.id}`} label="Eligibility"><Input id={`e-${c.id}`} name="eligibility" defaultValue={c.eligibility ?? ""} /></Field>
            <Field id={`l-${c.id}`} label="What you learn (one per line)" className="md:col-span-2"><Textarea id={`l-${c.id}`} name="learn" defaultValue={c.learn.join("\n")} /></Field>
            <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2">
              <Checkbox id={`p-${c.id}`} name="published" defaultChecked={c.published} label="Show on the website" />
              <Button type="submit">Save course</Button>
            </div>
          </form>
          <div className="mt-8 border-t border-line pt-6">
            <p className="font-medium text-navy-950">Batches</p>
            <ul className="mt-3 grid gap-2">
              {c.batches.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy-50 px-4 py-3 text-sm">
                  <span>{b.branch} · {new Date(b.startDate).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })} · {b.seats ?? "–"} seats</span>
                  <span className="flex items-center gap-3">
                    <Select aria-label="Batch status" value={b.status} className="h-10! w-32" onChange={(e) => run(() => api(`/admin/batches/${b.id}`, { method: "PATCH", body: { status: e.target.value } }), "Batch updated.")}>
                      {["OPEN", "FULL", "CLOSED"].map((s) => <option key={s} value={s}>{label(s)}</option>)}
                    </Select>
                    <button className="text-navy-700 underline underline-offset-4" onClick={() => run(() => api(`/admin/batches/${b.id}`, { method: "DELETE" }), "Batch removed.")}>Remove</button>
                  </span>
                </li>
              ))}
              {c.batches.length === 0 && <li className="text-sm text-muted">No batches yet.</li>}
            </ul>
            <form
              className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_8rem_auto] sm:items-end"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const seats = Number(f.get("seats"));
                run(() => api("/admin/batches", { method: "POST", body: { courseId: c.id, branch: f.get("branch"), startDate: f.get("start"), seats: seats > 0 ? seats : null } }), "Batch added.");
              }}
            >
              <Field id={`b-${c.id}`} label="Branch" required>
                <Select id={`b-${c.id}`} name="branch" required defaultValue="">
                  <option value="" disabled>Choose</option>
                  {BRANCHES.map((b) => <option key={b}>{b}</option>)}
                </Select>
              </Field>
              <Field id={`st-${c.id}`} label="Start date" required><Input id={`st-${c.id}`} name="start" type="date" required /></Field>
              <Field id={`se-${c.id}`} label="Seats"><Input id={`se-${c.id}`} name="seats" type="number" min={1} /></Field>
              <Button type="submit" variant="secondary">Add batch</Button>
            </form>
          </div>
        </Card>
      ))}
    </div>
  );
}

type User = { id: string; email: string; name: string; role: Role; active: boolean; totpEnabled: boolean; lastLoginAt: string | null };

function Users({ me }: { me: Me }) {
  const [users, setUsers] = useState<User[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => {
    api<User[]>("/admin/users").then(setUsers, (e) => setMsg(say(e)));
  }, []);
  useEffect(load, [load]);
  const patch = async (id: string, body: object, done: string) => {
    try {
      await api(`/admin/users/${id}`, { method: "PATCH", body });
      setMsg(done);
      load();
    } catch (e) {
      setMsg(say(e));
    }
  };
  return (
    <div className="grid gap-6">
      {msg && <p role="status" className="text-sm font-medium text-navy-900">{msg}</p>}
      <Card>
        <ul className="divide-y divide-line">
          {users.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <p className="text-navy-950">{u.name} <span className="text-muted">· {u.email}</span></p>
                <p className="text-sm text-muted">{label(u.role)} · {u.active ? "active" : "disabled"} · 2FA {u.totpEnabled ? "on" : "not set up"}</p>
              </div>
              {u.email !== me.email && (
                <div className="flex gap-4 text-sm">
                  <button className="underline underline-offset-4" onClick={() => patch(u.id, { active: !u.active }, "User updated.")}>{u.active ? "Disable" : "Enable"}</button>
                  <button className="underline underline-offset-4" onClick={() => patch(u.id, { resetTwoFactor: true }, "2FA reset. They set it up again at next sign-in.")}>Reset 2FA</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="font-display text-2xl text-navy-950">Add a user</h2>
        <form
          className="mt-6 grid gap-4 md:grid-cols-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            try {
              await api("/admin/users", { method: "POST", body: { name: f.get("name"), email: f.get("email"), role: f.get("role"), password: f.get("password") } });
              form.reset();
              setMsg("User added. Share the password with them privately; they set up 2FA at first sign-in.");
              load();
            } catch (err) {
              setMsg(err instanceof ApiError && err.code === "invalid" ? "Check the email, and use a password of 12 or more characters." : say(err));
            }
          }}
        >
          <Field id="u-name" label="Name" required><Input id="u-name" name="name" required /></Field>
          <Field id="u-email" label="Email" required><Input id="u-email" name="email" type="email" required /></Field>
          <Field id="u-role" label="Role" required>
            <Select id="u-role" name="role" defaultValue="STAFF">
              <option value="STAFF">Staff (enquiries)</option>
              <option value="EDITOR">Editor (courses and batches)</option>
              <option value="ADMIN">Admin (everything)</option>
            </Select>
          </Field>
          <Field id="u-pass" label="Temporary password" required hint="12 or more characters."><Input id="u-pass" name="password" type="password" autoComplete="new-password" minLength={12} required /></Field>
          <div className="md:col-span-2"><Button type="submit">Add user</Button></div>
        </form>
      </Card>
    </div>
  );
}
