"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Bell,
  Box,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLogout } from "@/hooks/use-logout";

const mainNavigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/products", icon: Box },
  { label: "Orders", href: "/orders", icon: ShoppingCart, badge: "24" },
];

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M24 2 44 13.2v21.6L24 46 4 34.8V13.2L24 2Z"
        fill="url(#manufacturing-brand)"
      />
      <path d="m24 9 13.5 7.6v14.8L24 39l-13.5-7.6V16.6L24 9Z" fill="white" />
      <path d="m24 14 9 5.1v9.8L24 34l-9-5.1v-9.8l9-5.1Z" fill="#6027F5" />
      <path
        d="m10.5 16.6 13.5 7.7 13.5-7.7M24 24.3V39"
        stroke="white"
        strokeWidth="2.5"
      />
      <defs>
        <linearGradient
          id="manufacturing-brand"
          x1="4"
          y1="2"
          x2="44"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#813BFF" />
          <stop offset="1" stopColor="#4D1BE8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Sidebar({
  onNavigate,
  onSignOut,
  signingOut,
  signOutError,
}: {
  onNavigate?: () => void;
  onSignOut: () => void;
  signingOut: boolean;
  signOutError: string | null;
}) {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="flex h-full flex-col bg-white px-3.5 py-5">
      <Link
        href="/dashboard"
        className="mb-7 flex h-11 items-center gap-2.5 px-2"
        onClick={onNavigate}
      >
        <BrandMark className="size-9 shrink-0" />
        <span className="text-[19px] font-bold tracking-[-0.055em] text-[#101322]">
          Manufacturing
        </span>
      </Link>

      <nav aria-label="Main navigation" className="space-y-1">
        {mainNavigation.map(({ label, href, icon: Icon, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-[10px] px-3 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b35f2]/40 ${
                active
                  ? "bg-[#f0eaff] text-[#5c25e9]"
                  : "text-[#26324b] hover:bg-[#f7f6fb] hover:text-[#5421de]"
              }`}
            >
              <Icon
                aria-hidden="true"
                className="size-[19px] shrink-0"
                strokeWidth={2}
              />
              <span className="flex-1">{label}</span>
              {badge ? (
                <span className="rounded-full bg-[#ede5ff] px-2 py-0.5 text-[11px] font-bold text-[#642bfa]">
                  {badge}
                </span>
              ) : null}
            </Link>
          );
        })}
        <div className="my-3 border-t border-[#edf0f5]" />
      </nav>

      <div className="mt-auto border-t border-[#edf0f5] pt-4">
        <div className="relative">
          {profileOpen ? (
            <div className="absolute inset-x-0 bottom-[calc(100%+8px)] rounded-xl border border-[#e8ebf2] bg-white p-2 shadow-[0_14px_40px_rgba(28,35,58,0.14)]">
              <p className="px-2 py-1 text-xs font-semibold text-[#68738a]">
                Jak krit P. · Administrator
              </p>
              <button
                type="button"
                disabled={signingOut}
                onClick={onSignOut}
                className="mt-1 flex min-h-10 w-full items-center gap-2 rounded-lg px-2 text-left text-sm font-semibold text-[#b42332] transition-colors hover:bg-[#fff1f2] disabled:opacity-60"
              >
                <LogOut aria-hidden="true" className="size-4" />
                {signingOut ? "Signing out..." : "Sign out"}
              </button>
              {signOutError ? (
                <p role="alert" className="px-2 py-1 text-xs text-[#b42332]">
                  {signOutError}
                </p>
              ) : null}
            </div>
          ) : null}
          <button
            type="button"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
            className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-[#f8f7fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b35f2]/40"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eee9ff] text-[13px] font-bold text-[#4f2ae8]">
              JP
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold text-[#171a28]">
                Jak krit P.
              </span>
              <span className="block text-[11px] text-[#59647d]">
                Administrator
              </span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`size-4 text-[#61708c] transition-transform ${profileOpen ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openPopover, setOpenPopover] = useState<
    "notifications" | "help" | "profile" | null
  >(null);
  const router = useRouter();
  const logoutMutation = useLogout();

  function togglePopover(popover: "notifications" | "help" | "profile") {
    setOpenPopover((current) => (current === popover ? null : popover));
  }

  function handleSignOut() {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        router.replace("/login");
        router.refresh();
      },
    });
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-[#101322]">
      <div
        className={`fixed inset-0 z-50 lg:hidden ${mobileNavOpen ? "block" : "hidden"}`}
      >
        <button
          aria-label="Close navigation"
          className="absolute inset-0 bg-[#172033]/35"
          onClick={() => setMobileNavOpen(false)}
        />
        <aside className="absolute inset-y-0 left-0 w-[265px] border-r border-[#edf0f5] shadow-2xl">
          <div className="absolute right-3 top-3 z-10">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              onClick={() => setMobileNavOpen(false)}
            >
              <X className="size-5" />
            </Button>
          </div>
          <Sidebar
            onNavigate={() => setMobileNavOpen(false)}
            onSignOut={handleSignOut}
            signingOut={logoutMutation.isPending}
            signOutError={
              logoutMutation.isError ? "Could not sign out. Try again." : null
            }
          />
        </aside>
      </div>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[214px] border-r border-[#e9edf4] lg:block">
        <Sidebar
          onSignOut={handleSignOut}
          signingOut={logoutMutation.isPending}
          signOutError={
            logoutMutation.isError ? "Could not sign out. Try again." : null
          }
        />
      </aside>

      <div className="lg:pl-[214px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center gap-3 border-b border-[#e8ebf2] bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-7">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 lg:hidden"
            aria-label="Open navigation"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
          <div className="relative hidden w-full max-w-[420px] sm:block">
            <Search
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-[#53617a]"
            />
            <Input
              aria-label="Search products, orders, and customers"
              placeholder="Search products, orders, customers..."
              className="h-10 rounded-[10px] border-[#e0e4ed] bg-white pl-10 pr-14 text-[12px] placeholder:text-[#65708a] focus-visible:border-[#8054f5] focus-visible:ring-[#8054f5]/20"
            />
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[#e4e7ee] bg-[#fafbfc] px-1.5 py-0.5 text-[10px] font-medium text-[#4e5870]">
              ⌘ K
            </kbd>
          </div>
          <span className="flex-1" />
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              onClick={() => togglePopover("notifications")}
            >
              <Bell className="size-[19px]" />
              <span
                aria-hidden="true"
                className="absolute right-[8px] top-[7px] size-2 rounded-full border border-white bg-[#f04452]"
              />
            </Button>
            {openPopover === "notifications" ? (
              <Popover title="Notifications" body="You're all caught up." />
            ) : null}
          </div>
          <div className="relative hidden sm:block">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Help"
              onClick={() => togglePopover("help")}
            >
              <CircleHelp className="size-[19px]" />
            </Button>
            {openPopover === "help" ? (
              <Popover
                title="Help center"
                body="Need a hand? Contact your workspace administrator."
              />
            ) : null}
          </div>
          <div className="relative border-l border-[#e8ebf2] pl-3">
            <button
              type="button"
              aria-label="Account menu"
              onClick={() => togglePopover("profile")}
              className="grid size-10 place-items-center rounded-full bg-[#eeeaff] text-[13px] font-bold text-[#4e2ce9] transition-colors hover:bg-[#e5ddff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b35f2]/40"
            >
              JP
            </button>
            {openPopover === "profile" ? (
              <Popover title="Jak krit P." body="Administrator" />
            ) : null}
          </div>
        </header>
        <main className="mx-auto min-h-[calc(100vh-72px)] w-full max-w-[1640px] px-4 py-5 sm:px-6 sm:py-6 lg:px-7">
          {children}
        </main>
      </div>
    </div>
  );
}

function Popover({ title, body }: { title: string; body: string }) {
  return (
    <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 rounded-xl border border-[#e8ebf2] bg-white p-4 shadow-[0_14px_40px_rgba(28,35,58,0.14)]">
      <p className="text-sm font-semibold text-[#171a28]">{title}</p>
      <p className="mt-1 text-xs leading-5 text-[#64708a]">{body}</p>
    </div>
  );
}
