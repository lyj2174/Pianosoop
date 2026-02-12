"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { mockReservations } from "@/lib/mock-data"
import type { LessonReservation } from "@/lib/types"

const DAYS = ["일", "월", "화", "수", "목", "금", "토"]
const MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

function formatDateStr(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

function getReservationsForDate(dateStr: string): LessonReservation[] {
  return mockReservations
    .filter((r) => r.date === dateStr && r.status !== "cancelled")
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
}

const statusColor: Record<string, string> = {
  confirmed: "bg-primary",
  pending: "bg-[hsl(38,70%,50%)]",
  changed: "bg-[hsl(28,60%,50%)]",
}

function CalendarEmptyIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

export default function AdminCalendar() {
  const today = new Date()
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string>(
    formatDateStr(today.getFullYear(), today.getMonth(), today.getDate())
  )

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const goToToday = () => {
    setCurrentYear(today.getFullYear())
    setCurrentMonth(today.getMonth())
    setSelectedDate(
      formatDateStr(today.getFullYear(), today.getMonth(), today.getDate())
    )
  }

  const selectedReservations = useMemo(
    () => getReservationsForDate(selectedDate),
    [selectedDate]
  )

  const calendarCells = useMemo(() => {
    const cells: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)
    return cells
  }, [firstDay, daysInMonth])

  const todayStr = formatDateStr(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  return (
    <div className="flex h-full flex-col gap-4 p-4 sm:gap-6 sm:p-6 lg:flex-row lg:p-8">
      {/* Calendar */}
      <div className="flex-1">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <h2 className="font-serif text-lg font-bold text-foreground sm:text-2xl">
              {currentYear}년 {MONTHS[currentMonth]}
            </h2>
            <button
              type="button"
              onClick={goToToday}
              className="rounded-lg border border-border bg-card px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:px-3 sm:py-1.5 sm:text-xs"
            >
              오늘
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={prevMonth}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="이전 달"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="다음 달"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Day headers */}
        <div className="mb-1 grid grid-cols-7 gap-px sm:mb-2">
          {DAYS.map((day, i) => (
            <div
              key={day}
              className={`py-1 text-center text-[11px] font-medium sm:py-2 sm:text-xs ${
                i === 0
                  ? "text-destructive/70"
                  : i === 6
                    ? "text-primary/70"
                    : "text-muted-foreground"
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-border bg-border">
          {calendarCells.map((day, idx) => {
            if (day === null) {
              return (
                <div key={`empty-${idx}`} className="min-h-[52px] bg-card/50 sm:min-h-[80px] lg:min-h-[100px]" />
              )
            }

            const dateStr = formatDateStr(currentYear, currentMonth, day)
            const reservations = getReservationsForDate(dateStr)
            const isToday = dateStr === todayStr
            const isSelected = dateStr === selectedDate
            const dayOfWeek = (firstDay + day - 1) % 7

            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setSelectedDate(dateStr)}
                className={`group relative min-h-[52px] bg-card p-1 text-left transition-colors hover:bg-secondary/50 sm:min-h-[80px] sm:p-1.5 lg:min-h-[100px] lg:p-2 ${
                  isSelected ? "bg-accent/60 ring-1 ring-inset ring-primary/20" : ""
                }`}
              >
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] sm:h-7 sm:w-7 sm:text-sm ${
                    isToday
                      ? "bg-primary font-bold text-primary-foreground"
                      : dayOfWeek === 0
                        ? "font-medium text-destructive/80"
                        : dayOfWeek === 6
                          ? "font-medium text-primary/80"
                          : "font-medium text-foreground"
                  }`}
                >
                  {day}
                </span>

                {/* Mobile: dots only */}
                {reservations.length > 0 && (
                  <div className="mt-0.5 flex flex-wrap gap-0.5 sm:hidden">
                    {reservations.slice(0, 4).map((r) => (
                      <span
                        key={r.id}
                        className={`h-1.5 w-1.5 rounded-full ${statusColor[r.status] || "bg-muted-foreground"}`}
                      />
                    ))}
                    {reservations.length > 4 && (
                      <span className="text-[8px] leading-none text-muted-foreground/50">
                        {`+${reservations.length - 4}`}
                      </span>
                    )}
                  </div>
                )}

                {/* Desktop: text indicators */}
                <div className="mt-1 hidden space-y-0.5 sm:block">
                  {reservations.slice(0, 3).map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center gap-1 truncate rounded px-1 py-0.5"
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusColor[r.status] || "bg-muted-foreground"}`}
                      />
                      <span className="truncate text-[10px] leading-tight text-muted-foreground">
                        {r.startTime} {r.memberName}
                      </span>
                    </div>
                  ))}
                  {reservations.length > 3 && (
                    <span className="block px-1 text-[10px] text-muted-foreground/60">
                      +{reservations.length - 3}건
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Side panel - selected date detail */}
      <div className="w-full shrink-0 lg:w-[320px]">
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-4 py-3 sm:px-5 sm:py-4">
            <h3 className="text-sm font-bold text-foreground">
              {selectedDate.replace(/-/g, ". ")}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {selectedReservations.length > 0
                ? `${selectedReservations.length}건의 예약`
                : "예약 없음"}
            </p>
          </div>

          <div className="max-h-[400px] overflow-y-auto p-2 sm:p-3 lg:max-h-[500px]">
            {selectedReservations.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center sm:py-12">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary sm:h-12 sm:w-12">
                  <CalendarEmptyIcon className="h-4 w-4 text-muted-foreground/50 sm:h-5 sm:w-5" />
                </div>
                <p className="text-xs text-muted-foreground/60 sm:text-sm">
                  이 날짜에는 예약이 없습니다
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedReservations.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-lg border border-border bg-background p-3 transition-colors hover:bg-secondary/30 sm:p-3.5"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[13px] font-bold text-foreground sm:text-sm">
                        {r.memberName}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
                          r.status === "confirmed"
                            ? "bg-primary/10 text-primary"
                            : r.status === "pending"
                              ? "bg-[hsl(38,70%,50%)]/10 text-[hsl(38,70%,40%)]"
                              : "bg-[hsl(28,60%,50%)]/10 text-[hsl(28,60%,40%)]"
                        }`}
                      >
                        {r.status === "confirmed"
                          ? "확정"
                          : r.status === "pending"
                            ? "대기"
                            : "변경"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground sm:gap-4">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {r.startTime} - {r.endTime}
                      </span>
                      {r.type === "lesson" && <span>{r.instructorName}</span>}
                      {r.type === "practice" && r.roomNumber && <span>{r.roomNumber}번 연습실</span>}
                    </div>
                    <div className="mt-1.5">
                      <span
                        className={`text-[10px] font-medium ${
                          r.type === "lesson"
                            ? "text-primary"
                            : "text-muted-foreground"
                        }`}
                      >
                        {r.type === "lesson" ? "레슨" : "연습실"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
