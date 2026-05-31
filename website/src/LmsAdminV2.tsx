import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  AlertTriangle,
  Bell,
  BookOpen,
  Building2,
  ChevronDown,
  Database,
  Download,
  FileCheck2,
  GraduationCap,
  KeyRound,
  Search,
  Settings,
  ShieldAlert,
  UserPlus,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type DashboardState = "loaded" | "skeleton" | "empty" | "error";

const navItems = [
  "Dashboard",
  "Users",
  "Courses",
  "Organizations",
  "Compliance",
  "Reports",
  "Settings",
];

const kpis = [
  {
    label: "Active Alerts",
    value: "7",
    detail: "2 critical · 5 warnings",
    tone: "critical",
    featured: true,
  },
  {
    label: "Active Users",
    value: "284",
    detail: "↑ 18 this month",
    tone: "success",
  },
  {
    label: "Pending Approvals",
    value: "12",
    detail: "4 urgent · 8 standard",
    tone: "warning",
  },
  {
    label: "Overdue Assignments",
    value: "38",
    detail: "Across 3 departments",
    tone: "warning",
  },
  {
    label: "System Uptime",
    value: "99.9%",
    detail: "All healthy",
    tone: "success",
  },
];

const activity = [
  {
    event: "New user registered",
    meta: "lms.user.created · alex.jordan@company.com",
    type: "User",
    time: "2m ago",
    icon: Users,
    tone: "accent",
  },
  {
    event: "Course published",
    meta: "course.lifecycle.published.v1 · Data Privacy 2026",
    type: "Course",
    time: "18m ago",
    icon: BookOpen,
    tone: "success",
  },
  {
    event: "Role permissions updated",
    meta: "lms.user.role.linked · Instructor role",
    type: "Permissions",
    time: "1h ago",
    icon: KeyRound,
    tone: "warning",
  },
  {
    event: "Department created",
    meta: "org.department.created · QA Engineering",
    type: "Org",
    time: "2h ago",
    icon: Building2,
    tone: "teal",
  },
  {
    event: "Bulk user import",
    meta: "lms.user.created × 14 · Engineering department",
    type: "User",
    time: "3h ago",
    icon: UserPlus,
    tone: "accent",
  },
  {
    event: "SSO configuration updated",
    meta: "tenant.config.updated · SAML / Okta",
    type: "System",
    time: "Yesterday",
    icon: Settings,
    tone: "danger",
  },
];

const alerts = [
  {
    group: "Critical",
    count: 2,
    items: [
      {
        title: "Storage at 78% capacity",
        sub: "2.3 GB remaining · threshold 80%",
        time: "Now",
      },
      {
        title: "Compliance deadline in 15 days",
        sub: "18 users incomplete · Safety Training",
        time: "1h",
      },
    ],
  },
  {
    group: "Warnings",
    count: 5,
    items: [
      {
        title: "5 courses awaiting approval",
        sub: "Instructor Studio · pending review",
        time: "2h",
      },
      {
        title: "12 overdue assignments",
        sub: "HR Compliance · 3 added Monday",
        time: "3h",
      },
      {
        title: "Failed logins × 8 from same IP",
        sub: "user@domain.com · possible threat",
        time: "4h",
      },
    ],
  },
  {
    group: "Pending",
    items: [
      {
        title: "Certificate export ready",
        sub: "Q1 2026 · 142 certificates",
        time: "5h",
      },
      {
        title: "Test user pending removal",
        sub: "test.user@co.com · 30d inactive",
        time: "Yesterday",
      },
    ],
  },
];

const users = [
  {
    name: "Alex Jordan",
    email: "alex.j@company.com",
    initials: "AJ",
    role: "Learner",
    department: "Engineering",
    joined: "Today",
    status: "Active",
  },
  {
    name: "Sara Khan",
    email: "s.khan@company.com",
    initials: "SK",
    role: "Learner",
    department: "HR",
    joined: "Yesterday",
    status: "Active",
  },
  {
    name: "Marcus Webb",
    email: "m.webb@company.com",
    initials: "MW",
    role: "Instructor",
    department: "Engineering",
    joined: "Mar 14",
    status: "Active",
  },
  {
    name: "Rajan Patel",
    email: "r.patel@company.com",
    initials: "RP",
    role: "Manager",
    department: "Product",
    joined: "Mar 12",
    status: "Pending",
  },
];

const quickActions = [
  { label: "Invite Users", sub: "Bulk or single", icon: UserPlus },
  { label: "Create Course", sub: "New module", icon: BookOpen },
  { label: "Compliance", sub: "View report", icon: FileCheck2 },
  { label: "Export Data", sub: "CSV · PDF", icon: Download },
  { label: "Manage Roles", sub: "Permissions", icon: KeyRound },
  { label: "Settings", sub: "System config", icon: Settings },
];

const stateOptions: DashboardState[] = ["loaded", "skeleton", "empty", "error"];

export default function LmsAdminV2() {
  const [state, setState] = useState<DashboardState>("loaded");

  const activeView = useMemo(() => {
    if (state === "skeleton") return <SkeletonView />;
    if (state === "empty") return <EmptyState onLoaded={() => setState("loaded")} />;
    if (state === "error") return <ErrorState onLoaded={() => setState("loaded")} />;
    return <Dashboard />;
  }, [state]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f4f4f2] text-[15px] text-[#1a1a18] antialiased [font-family:'Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(91,91,214,.12),transparent_34%),radial-gradient(circle_at_top_right,rgba(24,121,78,.08),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f4f4f2_35%,#eeeeec_100%)]" />
      <div className="pointer-events-none fixed inset-x-0 top-[112px] z-0 h-px bg-gradient-to-r from-transparent via-[#d4d4ce] to-transparent" />
      <div className="relative z-10">
        <Topbar />
        <Subnav />
        {activeView}
      </div>
      <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-[#52524e] bg-[#1a1a18] p-1.5 shadow-[0_20px_60px_rgba(26,26,24,.35)]">
        {stateOptions.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setState(option)}
            className={`rounded-full px-5 py-2 text-xs font-bold capitalize transition ${
              state === option
                ? "bg-white text-[#1a1a18]"
                : "text-white/45 hover:text-white"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e4e0] bg-white/95 shadow-[0_1px_0_rgba(255,255,255,.85),0_12px_38px_rgba(26,26,24,.06)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:px-10">
        <div className="mr-auto flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1a1a18] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_10px_24px_rgba(26,26,24,.18)]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-[-0.04em]">
              LMS
            </span>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.12em] text-[#8c8c84] sm:block">
              Admin Console
            </span>
          </div>
        </div>

        <div className="hidden h-9 min-w-[260px] items-center gap-2 rounded-lg border border-[#e4e4e0] bg-[#f4f4f2] px-3 text-[#8c8c84] shadow-[inset_0_1px_0_rgba(255,255,255,.9)] xl:flex">
          <Search className="h-4 w-4" />
          <span className="text-xs font-semibold">Search users, courses, audit events</span>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#e4e4e0] bg-white px-4 text-xs font-bold text-[#52524e] shadow-[0_1px_2px_rgba(26,26,24,.04)] hover:border-[#d4d4ce]">
            + User
          </Button>
          <Button variant="outline" size="sm" className="h-9 rounded-lg border-[#e4e4e0] bg-white px-4 text-xs font-bold text-[#52524e] shadow-[0_1px_2px_rgba(26,26,24,.04)] hover:border-[#d4d4ce]">
            + Course
          </Button>
          <Button size="sm" className="h-9 rounded-lg bg-[#1a1a18] px-4 text-xs font-bold text-white shadow-[0_10px_24px_rgba(26,26,24,.16)] hover:bg-[#52524e]">
            + Organization
          </Button>
        </div>

        <button className="hidden h-9 items-center gap-2 rounded-lg border border-[#e4e4e0] bg-white px-3 text-xs font-bold text-[#52524e] shadow-[0_1px_2px_rgba(26,26,24,.04)] transition hover:border-[#d4d4ce] md:flex">
          <Building2 className="h-4 w-4 text-[#5b5bd6]" />
          Acme Corp
          <ChevronDown className="h-3.5 w-3.5 text-[#8c8c84]" />
        </button>

        <button className="hidden h-9 items-center gap-2 rounded-lg border border-[#e4e4e0] bg-white px-3 text-xs font-bold text-[#52524e] shadow-[0_1px_2px_rgba(26,26,24,.04)] transition hover:border-[#d4d4ce] sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#5b5bd6]" />
          Admin
          <ChevronDown className="h-3.5 w-3.5 text-[#8c8c84]" />
        </button>

        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e4e0] bg-white text-[#52524e] shadow-[0_1px_2px_rgba(26,26,24,.04)]">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#c42b1c] ring-2 ring-white" />
        </button>

        <div className="flex h-9 items-center gap-2 rounded-full border border-[#e4e4e0] bg-white py-1 pl-1 pr-4 shadow-[0_1px_2px_rgba(26,26,24,.04)]">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1a18] text-[10px] font-extrabold text-white">
            SA
          </div>
          <span className="hidden text-xs font-bold text-[#52524e] sm:block">
            Sarah Al-Amri
          </span>
        </div>
      </div>
    </header>
  );
}

function Subnav() {
  return (
    <nav className="sticky top-16 z-30 border-b border-[#e4e4e0] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center overflow-x-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-1.5">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-bold transition ${
                item === "Dashboard"
                  ? "bg-[#1a1a18] text-white shadow-[0_8px_18px_rgba(26,26,24,.14)]"
                  : "text-[#8c8c84] hover:bg-[#eeeeec] hover:text-[#52524e]"
              }`}
            >
              {item}
            </button>
          ))}
          <button className="whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-bold text-[#8c8c84] transition hover:bg-[#eeeeec] hover:text-[#52524e]">
            Alerts
            <span className="ml-1 rounded-full bg-[#c42b1c] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
              7
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

function Dashboard() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-28 pt-10 sm:px-8 lg:px-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#8c8c84]">
            Monday · 16 March 2026
          </div>
          <h1 className="text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm font-medium text-[#8c8c84]">
            Platform health · 284 users · 47 courses · 2 critical alerts
          </p>
        </div>
        <Tabs defaultValue="30d">
          <TabsList className="h-11 border-[#e4e4e0] bg-white shadow-[0_10px_28px_rgba(26,26,24,.06)]">
            <TabsTrigger value="30d" className="h-8 px-5 data-[state=active]:bg-[#1a1a18] data-[state=active]:text-white">
              30d
            </TabsTrigger>
            <TabsTrigger value="90d" className="h-8 px-5 data-[state=active]:bg-[#1a1a18] data-[state=active]:text-white">
              90d
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <section className="mb-5 grid gap-4 lg:grid-cols-[1.7fr_repeat(4,1fr)]">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <UsagePanel />
          <ActivityPanel />
        </div>
        <AlertsPanel />
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-[1fr_340px]">
        <RecentUsers />
        <QuickActions />
      </section>
    </main>
  );
}

function KpiCard({
  label,
  value,
  detail,
  tone,
  featured = false,
}: {
  label: string;
  value: string;
  detail: string;
  tone: string;
  featured?: boolean;
}) {
  const toneClass =
    tone === "critical"
      ? "text-[#c42b1c]"
      : tone === "warning"
        ? "text-[#92400e]"
        : "text-[#18794e]";

  return (
    <Card
      className={`group relative overflow-hidden rounded-2xl border-[#e4e4e0] bg-[linear-gradient(180deg,#ffffff_0%,#f4f4f2_140%)] shadow-[0_18px_45px_rgba(26,26,24,.07),0_1px_2px_rgba(26,26,24,.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#d4d4ce] hover:shadow-[0_24px_70px_rgba(26,26,24,.11),0_1px_2px_rgba(26,26,24,.05)] ${
        featured ? "border-[rgba(196,43,28,.14)] bg-[linear-gradient(180deg,#ffffff_0%,#fff0ee_165%)]" : ""
      }`}
    >
      <CardContent className={`flex h-full min-h-[124px] items-center gap-5 p-5 ${featured ? "after:absolute after:inset-y-0 after:left-0 after:w-[4px] after:bg-[#c42b1c]" : ""}`}>
        <div className="min-w-0 flex-1">
          <div className={`mb-2 text-[11px] font-extrabold uppercase tracking-[0.1em] ${featured ? "text-[#c42b1c]" : "text-[#8c8c84]"}`}>
            {label}
          </div>
          <div className={`mb-2 text-[42px] font-extrabold leading-none tracking-[-0.06em] ${featured ? "text-[#c42b1c]" : "text-[#1a1a18]"}`}>
            {value}
          </div>
          <div className={`text-xs font-extrabold ${toneClass}`}>{detail}</div>
        </div>
        {featured ? (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[rgba(196,43,28,.14)] bg-[#fff0ee] text-[#c42b1c] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_12px_28px_rgba(196,43,28,.10)]">
            <ShieldAlert className="h-7 w-7" />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function UsagePanel() {
  return (
    <Card className="overflow-hidden rounded-2xl border-[#e4e4e0] bg-[linear-gradient(180deg,#ffffff_0%,#f4f4f2_170%)] shadow-[0_20px_60px_rgba(26,26,24,.08),0_1px_2px_rgba(26,26,24,.04)]">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-[#e4e4e0] bg-white/70 px-6 py-5">
        <div>
          <CardTitle className="text-base font-extrabold tracking-[-0.02em]">Platform Usage</CardTitle>
          <p className="mt-1 text-xs font-medium text-[#8c8c84]">
            Active users · enrollments · sessions
          </p>
        </div>
        <button className="rounded-full border border-[#e4e4e0] bg-white px-3 py-1.5 text-xs font-extrabold text-[#5b5bd6] shadow-[0_1px_2px_rgba(26,26,24,.04)] transition hover:border-[#d4d4ce]">
          View analytics →
        </button>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-[-0.06em]">847</span>
              <span className="rounded-full bg-[rgba(24,121,78,.08)] px-2 py-1 text-xs font-extrabold text-[#18794e]">
                ↑ 12%
              </span>
            </div>
            <div className="mt-1 text-sm font-medium text-[#8c8c84]">
              Total enrollments · last 30 days
            </div>
          </div>
          <div className="flex gap-1">
            <Badge className="border-[#1a1a18] bg-[#1a1a18] px-3 py-1 text-white">30d</Badge>
            <Badge variant="outline" className="border-[#e4e4e0] bg-white px-3 py-1 text-[#8c8c84]">90d</Badge>
          </div>
        </div>

        <div className="rounded-xl border border-[#e4e4e0] bg-white/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.9)]">
          <svg className="h-44 w-full overflow-visible" viewBox="0 0 640 112" preserveAspectRatio="none">
            <defs>
              <linearGradient id="usageFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B5BD6" stopOpacity=".12" />
                <stop offset="100%" stopColor="#5B5BD6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 36, 72, 108].map((y) => (
              <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#e4e4e0" strokeWidth="1" />
            ))}
            <polygon
              points="0,112 0,86 58,80 116,74 174,68 232,58 290,54 348,50 406,58 464,39 522,30 580,25 640,18 640,112"
              fill="url(#usageFill)"
            />
            <polyline
              points="0,86 58,80 116,74 174,68 232,58 290,54 348,50 406,58 464,39 522,30 580,25 640,18"
              fill="none"
              stroke="#5B5BD6"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="0,96 58,92 116,86 174,80 232,72 290,66 348,64 406,72 464,56 522,48 580,41 640,35"
              fill="none"
              stroke="#d4d4ce"
              strokeDasharray="6 6"
              strokeWidth="2"
            />
            <circle cx="640" cy="18" r="4" fill="#5B5BD6" />
          </svg>
          <div className="mt-4 grid grid-cols-6 gap-1 text-center text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#b8b8b0] sm:grid-cols-12">
            {["Mar 1", "Mar 5", "Mar 8", "Mar 11", "Mar 14", "Mar 17", "Mar 20", "Mar 23", "Mar 26", "Mar 29", "Apr 1", "Apr 5"].map((date) => (
              <span key={date}>{date}</span>
            ))}
          </div>
        </div>

        <Separator className="my-5 bg-[#e4e4e0]" />

        <div className="grid gap-3 sm:grid-cols-4">
          {[
            ["78%", "Completion", "text-[#1a1a18]"],
            ["142", "Certs Issued", "text-[#1a1a18]"],
            ["5.4h", "Avg / User", "text-[#1a1a18]"],
            ["12", "Overdue", "text-[#c42b1c]"],
          ].map(([value, label, color]) => (
            <div key={label} className="rounded-xl border border-[#e4e4e0] bg-[#eeeeec] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,.75)]">
              <div className={`text-2xl font-extrabold tracking-[-0.05em] ${color}`}>{value}</div>
              <div className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#8c8c84]">{label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityPanel() {
  return (
    <Card className="overflow-hidden rounded-2xl border-[#e4e4e0] bg-white shadow-[0_20px_60px_rgba(26,26,24,.08),0_1px_2px_rgba(26,26,24,.04)]">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-[#e4e4e0] bg-white/70 px-6 py-5">
        <CardTitle className="text-base font-extrabold tracking-[-0.02em]">System Activity</CardTitle>
        <button className="rounded-full border border-[#e4e4e0] bg-white px-3 py-1.5 text-xs font-extrabold text-[#5b5bd6] shadow-[0_1px_2px_rgba(26,26,24,.04)] transition hover:border-[#d4d4ce]">
          View audit log →
        </button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-[40px_1fr_112px_92px] gap-3 border-b border-[#e4e4e0] bg-[#eeeeec] px-6 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8c8c84]">
          <div />
          <div>Event</div>
          <div>Type</div>
          <div className="text-right">Time</div>
        </div>
        {activity.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.event} className="grid min-h-[64px] grid-cols-[40px_1fr_112px_92px] items-center gap-3 border-b border-[#e4e4e0] px-6 py-3 transition last:border-b-0 hover:bg-[#f4f4f2]">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${toneBorder(item.tone)} ${toneBg(item.tone)} shadow-[inset_0_1px_0_rgba(255,255,255,.8)]`}>
                <Icon className={`h-[18px] w-[18px] ${toneText(item.tone)}`} />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold">{item.event}</div>
                <div className="mt-0.5 truncate text-xs font-medium text-[#8c8c84]">{item.meta}</div>
              </div>
              <StatusBadge tone={item.tone}>{item.type}</StatusBadge>
              <div className="text-right text-xs font-semibold text-[#8c8c84]">{item.time}</div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function AlertsPanel() {
  return (
    <Card className="sticky top-[132px] max-h-[calc(100vh-164px)] overflow-hidden rounded-2xl border-[#e4e4e0] bg-white shadow-[0_20px_60px_rgba(26,26,24,.08),0_1px_2px_rgba(26,26,24,.04)]">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-[#e4e4e0] bg-white/70 px-5 py-5">
        <CardTitle className="flex items-center gap-2 text-base font-extrabold tracking-[-0.02em]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#c42b1c] shadow-[0_0_0_4px_rgba(196,43,28,.08)]" />
          System Alerts
        </CardTitle>
        <Badge className="rounded-full bg-[#fff0ee] px-3 py-1 text-[#c42b1c] hover:bg-[#fff0ee]">7 open</Badge>
      </CardHeader>
      <CardContent className="max-h-[calc(100vh-252px)] overflow-y-auto p-0">
        {alerts.map((section) => (
          <div key={section.group}>
            <div className={`flex items-center gap-2 border-b border-[#e4e4e0] bg-[#eeeeec] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.1em] ${section.group === "Critical" ? "text-[#c42b1c]" : section.group === "Warnings" ? "text-[#92400e]" : "text-[#5b5bd6]"}`}>
              {section.group}
              {section.count ? (
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px]">{section.count}</span>
              ) : null}
            </div>
            {section.items.map((item) => (
              <div
                key={item.title}
                className={`grid grid-cols-[20px_1fr_42px] gap-3 border-b border-[#e4e4e0] px-5 py-4 transition hover:bg-[#f4f4f2] ${
                  section.group === "Critical"
                    ? "border-l-[4px] border-l-[#c42b1c] bg-[#fff0ee]"
                    : section.group === "Warnings"
                      ? "border-l-[4px] border-l-[#92400e]"
                      : "border-l-[4px] border-l-[#5b5bd6]"
                }`}
              >
                <AlertTriangle className={`mt-0.5 h-4 w-4 ${section.group === "Critical" ? "text-[#c42b1c]" : section.group === "Warnings" ? "text-[#92400e]" : "text-[#5b5bd6]"}`} />
                <div className="min-w-0">
                  <div className={`truncate text-sm font-extrabold ${section.group === "Critical" ? "text-[#c42b1c]" : "text-[#1a1a18]"}`}>{item.title}</div>
                  <div className="mt-0.5 truncate text-xs font-medium text-[#8c8c84]">{item.sub}</div>
                </div>
                <div className="text-right text-xs font-bold text-[#b8b8b0]">{item.time}</div>
              </div>
            ))}
          </div>
        ))}
      </CardContent>
      <div className="border-t border-[#e4e4e0] bg-white/80 p-4">
        <Button variant="outline" className="h-10 w-full rounded-lg border-[#e4e4e0] text-xs font-bold text-[#52524e] hover:border-[#d4d4ce]">
          View All 7 Alerts
        </Button>
      </div>
    </Card>
  );
}

function RecentUsers() {
  return (
    <Card className="overflow-hidden rounded-2xl border-[#e4e4e0] bg-white shadow-[0_20px_60px_rgba(26,26,24,.08),0_1px_2px_rgba(26,26,24,.04)]">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-[#e4e4e0] bg-white/70 px-6 py-5">
        <CardTitle className="text-base font-extrabold tracking-[-0.02em]">Recent Users</CardTitle>
        <button className="rounded-full border border-[#e4e4e0] bg-white px-3 py-1.5 text-xs font-extrabold text-[#5b5bd6] shadow-[0_1px_2px_rgba(26,26,24,.04)] transition hover:border-[#d4d4ce]">
          Manage all →
        </button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="hidden grid-cols-[1fr_110px_132px_100px_96px] gap-4 border-b border-[#e4e4e0] bg-[#eeeeec] px-6 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8c8c84] md:grid">
          <div>User</div>
          <div className="text-right">Role</div>
          <div className="text-right">Department</div>
          <div className="text-right">Joined</div>
          <div className="text-right">Status</div>
        </div>
        {users.map((user) => (
          <div key={user.email} className="grid gap-3 border-b border-[#e4e4e0] px-6 py-4 transition last:border-b-0 hover:bg-[#f4f4f2] md:grid-cols-[1fr_110px_132px_100px_96px] md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1a18] text-xs font-extrabold text-white shadow-[0_10px_24px_rgba(26,26,24,.16)]">
                {user.initials}
              </div>
              <div>
                <div className="text-sm font-extrabold">{user.name}</div>
                <div className="text-xs font-medium text-[#8c8c84]">{user.email}</div>
              </div>
            </div>
            <div className="text-sm font-bold text-[#52524e] md:text-right">{user.role}</div>
            <div className="text-sm font-medium text-[#8c8c84] md:text-right">{user.department}</div>
            <div className="text-sm font-medium text-[#8c8c84] md:text-right">{user.joined}</div>
            <div className="md:text-right">
              <StatusBadge tone={user.status === "Active" ? "success" : "warning"}>{user.status}</StatusBadge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  return (
    <section>
      <div className="mb-3 text-base font-extrabold tracking-[-0.02em]">Quick Actions</div>
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              className="group rounded-2xl border border-[#e4e4e0] bg-[linear-gradient(180deg,#ffffff_0%,#f4f4f2_165%)] p-5 text-left shadow-[0_14px_38px_rgba(26,26,24,.07),0_1px_2px_rgba(26,26,24,.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#d4d4ce] hover:shadow-[0_24px_60px_rgba(26,26,24,.11),0_1px_2px_rgba(26,26,24,.05)]"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(91,91,214,.2)] bg-[#efefff] text-[#5b5bd6] transition group-hover:shadow-[0_10px_24px_rgba(91,91,214,.12)]">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-extrabold">{action.label}</div>
              <div className="mt-1 text-xs font-medium text-[#8c8c84]">{action.sub}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function SkeletonView() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-28 pt-10 sm:px-8 lg:px-10">
      <div className="mb-6 flex justify-between">
        <div>
          <Skeleton className="mb-3 h-4 w-36" />
          <Skeleton className="mb-3 h-9 w-72" />
          <Skeleton className="h-4 w-96" />
        </div>
        <Skeleton className="hidden h-11 w-40 sm:block" />
      </div>
      <div className="mb-5 grid gap-4 lg:grid-cols-[1.7fr_repeat(4,1fr)]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index} className="rounded-2xl border-[#e4e4e0] bg-white shadow-[0_18px_45px_rgba(26,26,24,.07)]">
            <CardContent className="p-5">
              <Skeleton className="mb-3 h-10 w-20" />
              <Skeleton className="mb-3 h-4 w-28" />
              <Skeleton className="h-4 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <Card className="rounded-2xl border-[#e4e4e0] bg-white shadow-[0_20px_60px_rgba(26,26,24,.08)]">
          <CardContent className="p-6">
            <Skeleton className="mb-5 h-52 w-full" />
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-14 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-[#e4e4e0] bg-white shadow-[0_20px_60px_rgba(26,26,24,.08)]">
          <CardContent className="space-y-4 p-5">
            {Array.from({ length: 7 }).map((_, index) => (
              <Skeleton key={index} className="h-16 w-full" />
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function EmptyState({ onLoaded }: { onLoaded: () => void }) {
  return (
    <main className="flex min-h-[calc(100vh-112px)] items-center justify-center px-6 pb-28 text-center">
      <div className="max-w-lg rounded-2xl border border-[#e4e4e0] bg-white/80 p-10 shadow-[0_24px_70px_rgba(26,26,24,.10)] backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#e4e4e0] bg-white text-[#8c8c84] shadow-[0_12px_28px_rgba(26,26,24,.08)]">
          <Database className="h-8 w-8" />
        </div>
        <h1 className="mb-3 text-3xl font-extrabold tracking-[-0.04em]">
          Platform freshly initialized.
        </h1>
        <p className="mb-8 text-base leading-7 text-[#8c8c84]">
          Invite your first users and publish your first course to start seeing
          platform activity here.
        </p>
        <div className="flex justify-center gap-2">
          <Button onClick={onLoaded} className="bg-[#1a1a18] text-white hover:bg-[#52524e]">
            + Invite User
          </Button>
          <Button variant="outline" className="border-[#e4e4e0] bg-white text-[#52524e]">
            + Create Course
          </Button>
        </div>
      </div>
    </main>
  );
}

function ErrorState({ onLoaded }: { onLoaded: () => void }) {
  return (
    <main className="flex min-h-[calc(100vh-112px)] items-center justify-center px-6 pb-28 text-center">
      <div className="max-w-lg rounded-2xl border border-[rgba(196,43,28,.14)] bg-white/80 p-10 shadow-[0_24px_70px_rgba(26,26,24,.10)] backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(196,43,28,.14)] bg-[#fff0ee] text-[#c42b1c] shadow-[0_12px_28px_rgba(196,43,28,.10)]">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h1 className="mb-3 text-3xl font-extrabold tracking-[-0.04em]">
          Couldn't load platform data.
        </h1>
        <p className="mb-8 text-base leading-7 text-[#8c8c84]">
          There was a problem connecting to the server. System health may be
          affected.
        </p>
        <Button onClick={onLoaded} className="bg-[#1a1a18] text-white hover:bg-[#52524e]">
          Try Again
        </Button>
      </div>
    </main>
  );
}

function Skeleton({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-gradient-to-r from-[#eeeeec] via-[#e4e4e0] to-[#eeeeec] ${className}`}
    />
  );
}

function StatusBadge({
  children,
  tone,
}: {
  children: ReactNode;
  tone: string;
}) {
  return (
    <Badge
      variant="outline"
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${toneBorder(tone)} ${toneBg(tone)} ${toneText(tone)}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </Badge>
  );
}

function toneBg(tone: string) {
  if (tone === "success") return "bg-[rgba(24,121,78,.08)]";
  if (tone === "warning") return "bg-[#fef9ee]";
  if (tone === "danger") return "bg-[rgba(196,43,28,.07)]";
  if (tone === "teal") return "bg-[rgba(13,115,119,.07)]";
  return "bg-[#efefff]";
}

function toneText(tone: string) {
  if (tone === "success") return "text-[#18794e]";
  if (tone === "warning") return "text-[#92400e]";
  if (tone === "danger") return "text-[#c42b1c]";
  if (tone === "teal") return "text-[#0d7377]";
  return "text-[#5b5bd6]";
}

function toneBorder(tone: string) {
  if (tone === "success") return "border-[rgba(24,121,78,.14)]";
  if (tone === "warning") return "border-[rgba(146,64,14,.15)]";
  if (tone === "danger") return "border-[rgba(196,43,28,.14)]";
  if (tone === "teal") return "border-[rgba(13,115,119,.15)]";
  return "border-[rgba(91,91,214,.2)]";
}
