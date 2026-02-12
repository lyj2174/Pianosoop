"use client"

import { useState, useEffect } from "react"
import { Check, CalendarPlus, RefreshCw, XCircle, Info } from "lucide-react"
import { mockNotifications } from "@/lib/mock-data"
import type { Notification } from "@/lib/types"

const typeConfig: Record<
  Notification["type"],
  { icon: typeof CalendarPlus; label: string; color: string }
> = {
  reservation: {
    icon: CalendarPlus,
    label: "새 예약",
    color: "bg-primary/10 text-primary",
  },
  change: {
    icon: RefreshCw,
    label: "변경",
    color: "bg-[hsl(38,70%,50%)]/10 text-[hsl(38,70%,40%)]",
  },
  cancel: {
    icon: XCircle,
    label: "취소",
    color: "bg-destructive/10 text-destructive",
  },
  system: {
    icon: Info,
    label: "시스템",
    color: "bg-secondary text-secondary-foreground",
  },
}

function formatTimeStatic(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString("ko-KR", { month: "short", day: "numeric" })
}

function formatTimeRelative(dateStr: string) {
  const d = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffH = Math.floor(diffMs / (1000 * 60 * 60))
  const diffD = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffH < 1) return "방금 전"
  if (diffH < 24) return `${diffH}시간 전`
  if (diffD < 7) return `${diffD}일 전`
  return d.toLocaleDateString("ko-KR")
}

function formatTime(dateStr: string) {
  return formatTimeRelative(dateStr)
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">알림</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {unreadCount > 0
              ? `${unreadCount}개의 읽지 않은 알림`
              : "모든 알림을 확인했습니다"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Check className="h-4 w-4" />
            모두 읽음 처리
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map((notification) => {
          const config = typeConfig[notification.type]
          const Icon = config.icon

          return (
            <div
              key={notification.id}
              className={`group relative rounded-xl border bg-card p-4 transition-all hover:shadow-sm ${
                notification.read
                  ? "border-border"
                  : "border-primary/20 bg-primary/[0.02]"
              }`}
            >
              <div className="flex gap-3.5">
                {/* Icon */}
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.color}`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-foreground">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground/60">
                      {mounted ? formatTimeRelative(notification.createdAt) : formatTimeStatic(notification.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {notification.message}
                  </p>
                </div>

                {/* Read button */}
                {!notification.read && (
                  <button
                    type="button"
                    onClick={() => markAsRead(notification.id)}
                    className="mt-0.5 shrink-0 rounded-lg p-2 text-muted-foreground opacity-0 transition-all hover:bg-secondary hover:text-foreground group-hover:opacity-100"
                    aria-label="읽음 처리"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )
        })}

        {notifications.length === 0 && (
          <div className="py-16 text-center text-sm text-muted-foreground">
            알림이 없습니다
          </div>
        )}
      </div>
    </div>
  )
}
