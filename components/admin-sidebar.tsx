"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarDays,
  Users,
  Bell,
  FileText,
  Ticket,
  GraduationCap,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/admin", label: "일정", icon: CalendarDays },
  { href: "/admin/members", label: "회원", icon: Users },
  { href: "/admin/notifications", label: "알림", icon: Bell, badge: 2 },
  { href: "/admin/board", label: "게시판", icon: FileText },
  { href: "/admin/subscriptions", label: "수강권", icon: Ticket },
  { href: "/admin/instructors", label: "강사", icon: GraduationCap },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin"
    return pathname.startsWith(href)
  }

  return (
    <aside
      className={`relative flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-[240px]"
      }`}
    >
      {/* Logo */}
      <div className={`flex h-16 items-center border-b border-sidebar-border px-5 ${collapsed ? "justify-center" : ""}`}>
        {!collapsed && (
          <Link href="/admin" className="flex items-center gap-2.5">
            <svg width="28" height="28" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect x="8" y="28" width="4" height="14" rx="1" fill="hsl(40,30%,85%)" />
              <rect x="14" y="28" width="4" height="14" rx="1" fill="hsl(40,15%,60%)" />
              <rect x="20" y="28" width="4" height="14" rx="1" fill="hsl(40,30%,85%)" />
              <rect x="26" y="28" width="4" height="14" rx="1" fill="hsl(40,15%,60%)" />
              <rect x="32" y="28" width="4" height="14" rx="1" fill="hsl(40,30%,85%)" />
              <rect x="38" y="28" width="4" height="14" rx="1" fill="hsl(40,15%,60%)" />
              <path d="M20 12C20 12 23 9 26 11C29 13 27 18 24 19C21 20 18 17 20 12Z" fill="hsl(40,30%,85%)" opacity="0.7" />
            </svg>
            <span className="font-serif text-base font-bold text-sidebar-foreground">
              피아노숲
            </span>
          </Link>
        )}
        {collapsed && (
          <svg width="24" height="24" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="8" y="28" width="4" height="14" rx="1" fill="hsl(40,30%,85%)" />
            <rect x="14" y="28" width="4" height="14" rx="1" fill="hsl(40,15%,60%)" />
            <rect x="20" y="28" width="4" height="14" rx="1" fill="hsl(40,30%,85%)" />
            <rect x="26" y="28" width="4" height="14" rx="1" fill="hsl(40,15%,60%)" />
            <rect x="32" y="28" width="4" height="14" rx="1" fill="hsl(40,30%,85%)" />
            <rect x="38" y="28" width="4" height="14" rx="1" fill="hsl(40,15%,60%)" />
          </svg>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-sm transition-colors hover:bg-sidebar-accent"
        aria-label={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  } ${collapsed ? "justify-center px-0" : ""}`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "text-sidebar-primary" : ""}`} />
                  {!collapsed && (
                    <>
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[hsl(0,65%,48%)] px-1.5 text-[10px] font-bold text-[hsl(0,0%,98%)]">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute right-2 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[hsl(0,65%,48%)] px-1 text-[9px] font-bold text-[hsl(0,0%,98%)]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className={`border-t border-sidebar-border p-3 ${collapsed ? "flex justify-center" : ""}`}>
        <Link
          href="/"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/50 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground ${
            collapsed ? "justify-center px-0" : ""
          }`}
          title={collapsed ? "로그아웃" : undefined}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>로그아웃</span>}
        </Link>
      </div>
    </aside>
  )
}
