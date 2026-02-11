"use client"

import Link from "next/link"
import { Music, LogOut } from "lucide-react"

export default function MemberPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <svg width="24" height="24" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect x="8" y="28" width="4" height="14" rx="1" fill="hsl(152,32%,28%)" />
              <rect x="14" y="28" width="4" height="14" rx="1" fill="hsl(30,10%,20%)" />
              <rect x="20" y="28" width="4" height="14" rx="1" fill="hsl(152,32%,28%)" />
              <rect x="26" y="28" width="4" height="14" rx="1" fill="hsl(30,10%,20%)" />
              <rect x="32" y="28" width="4" height="14" rx="1" fill="hsl(152,32%,28%)" />
              <rect x="38" y="28" width="4" height="14" rx="1" fill="hsl(30,10%,20%)" />
            </svg>
            <span className="font-serif text-base font-bold text-foreground">
              피아노숲
            </span>
          </div>
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" />
            로그아웃
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-2xl font-bold text-foreground">
            안녕하세요, 김민지님
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            오늘도 즐거운 연습 되세요
          </p>
        </div>

        {/* Quick info cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-1 text-xs font-medium text-muted-foreground">수강권</p>
            <p className="text-sm font-bold text-foreground">기본반 (주1회)</p>
            <p className="mt-2 text-xs text-muted-foreground">
              잔여 레슨: <span className="font-bold text-primary">3회</span>
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-1 text-xs font-medium text-muted-foreground">다음 레슨</p>
            <p className="text-sm font-bold text-foreground">2월 12일 (수) 14:00</p>
            <p className="mt-2 text-xs text-muted-foreground">
              담당: <span className="font-medium text-foreground">윤선생</span>
            </p>
          </div>
        </div>

        {/* Upcoming reservations */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-bold text-foreground">예정된 일정</h2>
          </div>
          <div className="divide-y divide-border">
            <ReservationRow
              date="2/12 (수)"
              time="14:00 - 14:50"
              instructor="윤선생"
              type="레슨"
            />
            <ReservationRow
              date="2/15 (토)"
              time="14:00 - 14:50"
              instructor="-"
              type="연습실"
            />
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground/50">
          예약 변경이 필요하시면 학원으로 연락해주세요
        </p>
      </div>
    </main>
  )
}

function ReservationRow({
  date,
  time,
  instructor,
  type,
}: {
  date: string
  time: string
  instructor: string
  type: string
}) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5">
      <div>
        <p className="text-sm font-medium text-foreground">{date}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{time}</p>
      </div>
      <div className="text-right">
        <span
          className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-medium ${
            type === "레슨"
              ? "bg-primary/10 text-primary"
              : "bg-secondary text-secondary-foreground"
          }`}
        >
          {type}
        </span>
        {instructor !== "-" && (
          <p className="mt-1 text-xs text-muted-foreground">{instructor}</p>
        )}
      </div>
    </div>
  )
}
