"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, X, Clock, DoorOpen, Music } from "lucide-react"
import { mockReservations, mockInstructors } from "@/lib/mock-data"
import type { LessonReservation } from "@/lib/types"

const CURRENT_MEMBER_ID = "m1"
const DAYS = ["일", "월", "화", "수", "목", "금", "토"]
const MONTHS = ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"]
const TIME_SLOTS = Array.from({ length: 11 }, (_, i) => {
  const h = 11 + i
  return { start: `${h}:00`, end: `${h + 1}:00`, label: `${h}:00` }
})
const ROOMS = Array.from({ length: 10 }, (_, i) => i + 1)

function getDaysInMonth(y: number, m: number) { return new Date(y, m + 1, 0).getDate() }
function getFirstDayOfMonth(y: number, m: number) { return new Date(y, m, 1).getDay() }
function fmtDate(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`
}

type ReservationType = "practice" | "lesson"
type BookingStep = "select-type" | "select-time" | "select-room" | "select-instructor" | "confirm"

export default function MemberSchedulePage() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState(fmtDate(today.getFullYear(), today.getMonth(), today.getDate()))

  // Booking state
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingStep, setBookingStep] = useState<BookingStep>("select-type")
  const [reservationType, setReservationType] = useState<ReservationType>("practice")
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null)
  const [selectedInstructor, setSelectedInstructor] = useState("")
  const [reservations, setReservations] = useState<LessonReservation[]>(mockReservations)

  const myReservations = useMemo(
    () => reservations.filter((r) => r.date === selectedDate && r.memberId === CURRENT_MEMBER_ID && r.status !== "cancelled"),
    [reservations, selectedDate]
  )

  const allDateReservations = useMemo(
    () => reservations.filter((r) => r.date === selectedDate && r.status !== "cancelled"),
    [reservations, selectedDate]
  )

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)
  const todayStr = fmtDate(today.getFullYear(), today.getMonth(), today.getDate())

  const cells = useMemo(() => {
    const c: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) c.push(null)
    for (let d = 1; d <= daysInMonth; d++) c.push(d)
    return c
  }, [firstDay, daysInMonth])

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(year - 1) } else { setMonth(month - 1) } }
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(year + 1) } else { setMonth(month + 1) } }

  const openBooking = () => {
    setBookingStep("select-type")
    setReservationType("practice")
    setSelectedTime("")
    setSelectedRoom(null)
    setSelectedInstructor("")
    setBookingOpen(true)
  }

  const getOccupiedRooms = (time: string) => {
    return allDateReservations
      .filter((r) => r.type === "practice" && r.startTime === time)
      .map((r) => r.roomNumber)
      .filter(Boolean) as number[]
  }

  const getOccupiedInstructorTimes = (instructorId: string) => {
    return allDateReservations
      .filter((r) => r.type === "lesson" && r.instructorId === instructorId)
      .map((r) => r.startTime)
  }

  const confirmBooking = () => {
    const newRes: LessonReservation = {
      id: `r${Date.now()}`,
      memberId: CURRENT_MEMBER_ID,
      memberName: "김민지",
      instructorId: reservationType === "lesson" ? selectedInstructor : "",
      instructorName: reservationType === "lesson"
        ? (mockInstructors.find((i) => i.id === selectedInstructor)?.name || "")
        : "",
      date: selectedDate,
      startTime: selectedTime,
      endTime: `${parseInt(selectedTime) + 1}:00`,
      type: reservationType,
      roomNumber: reservationType === "practice" ? (selectedRoom ?? undefined) : undefined,
      status: "confirmed",
    }
    setReservations([...reservations, newRes])
    setBookingOpen(false)
  }

  const getDateReservationCount = (dateStr: string) => {
    return reservations.filter((r) => r.date === dateStr && r.memberId === CURRENT_MEMBER_ID && r.status !== "cancelled").length
  }

  return (
    <div className="mx-auto max-w-3xl p-4 sm:p-6">
      {/* Month navigation */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-lg font-bold text-foreground sm:text-xl">
          {year}년 {MONTHS[month]}
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => { setYear(today.getFullYear()); setMonth(today.getMonth()); setSelectedDate(todayStr) }}
            className="mr-1 rounded-lg border border-border px-2 py-1 text-[11px] font-medium text-muted-foreground hover:bg-secondary hover:text-foreground sm:px-3 sm:text-xs"
          >
            오늘
          </button>
          <button type="button" onClick={prevMonth} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="이전 달">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={nextMonth} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="다음 달">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="mb-1 grid grid-cols-7">
        {DAYS.map((day, i) => (
          <div key={day} className={`py-1.5 text-center text-[11px] font-medium sm:text-xs ${i === 0 ? "text-destructive/70" : i === 6 ? "text-primary/70" : "text-muted-foreground"}`}>
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="mb-4 grid grid-cols-7 gap-1 sm:mb-6 sm:gap-1.5">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`e-${idx}`} className="aspect-square" />
          const ds = fmtDate(year, month, day)
          const isToday = ds === todayStr
          const isSelected = ds === selectedDate
          const count = getDateReservationCount(ds)
          const dow = (firstDay + day - 1) % 7
          return (
            <button
              key={ds}
              type="button"
              onClick={() => setSelectedDate(ds)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-xl transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : isToday
                    ? "bg-accent font-bold text-foreground"
                    : dow === 0
                      ? "text-destructive/70 hover:bg-secondary"
                      : dow === 6
                        ? "text-primary/70 hover:bg-secondary"
                        : "text-foreground hover:bg-secondary"
              }`}
            >
              <span className="text-[13px] font-medium sm:text-sm">{day}</span>
              {count > 0 && (
                <span className={`mt-0.5 h-1 w-1 rounded-full ${isSelected ? "bg-primary-foreground" : "bg-primary"}`} />
              )}
            </button>
          )
        })}
      </div>

      {/* Selected date info + book button */}
      <div className="mb-4 flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
        <div>
          <p className="text-sm font-bold text-foreground">{selectedDate.replace(/-/g, ". ")}</p>
          <p className="text-xs text-muted-foreground">
            {myReservations.length > 0 ? `${myReservations.length}건의 내 예약` : "예약 없음"}
          </p>
        </div>
        <button
          type="button"
          onClick={openBooking}
          className="rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:opacity-90 sm:px-4 sm:text-sm"
        >
          예약하기
        </button>
      </div>

      {/* My reservations for selected date */}
      {myReservations.length > 0 && (
        <div className="space-y-2">
          {myReservations.map((r) => (
            <div key={r.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 sm:p-4">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${r.type === "lesson" ? "bg-primary/10" : "bg-accent"}`}>
                {r.type === "lesson" ? <Music className="h-4 w-4 text-primary" /> : <DoorOpen className="h-4 w-4 text-accent-foreground" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-foreground sm:text-sm">
                  {r.type === "lesson" ? `레슨 - ${r.instructorName}` : `연습실 ${r.roomNumber}번`}
                </p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {r.startTime} - {r.endTime}
                </p>
              </div>
              <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium ${
                r.status === "confirmed" ? "bg-primary/10 text-primary" : "bg-[hsl(38,70%,50%)]/10 text-[hsl(38,70%,40%)]"
              }`}>
                {r.status === "confirmed" ? "확정" : "대기"}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal / Bottom Sheet */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-md border border-border bg-card shadow-lg">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-5 py-4 rounded-t-2xl sm:rounded-t-xl">
              <h3 className="font-serif text-base font-bold text-foreground">
                {bookingStep === "select-type" && "예약 유형 선택"}
                {bookingStep === "select-time" && "시간 선택"}
                {bookingStep === "select-room" && "연습실 선택"}
                {bookingStep === "select-instructor" && "강사 선택"}
                {bookingStep === "confirm" && "예약 확인"}
              </h3>
              <button type="button" onClick={() => setBookingOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="닫기">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5">
              {/* Step: Select type */}
              {bookingStep === "select-type" && (
                <div className="space-y-3">
                  <p className="mb-4 text-sm text-muted-foreground">{selectedDate.replace(/-/g, ". ")} 예약</p>
                  <button
                    type="button"
                    onClick={() => { setReservationType("practice"); setBookingStep("select-time") }}
                    className="flex w-full items-center gap-4 rounded-xl border border-border bg-background p-4 text-left transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent">
                      <DoorOpen className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">연습실 예약</p>
                      <p className="text-xs text-muted-foreground">11:00 ~ 22:00 / 1시간 단위</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setReservationType("lesson"); setBookingStep("select-instructor") }}
                    className="flex w-full items-center gap-4 rounded-xl border border-border bg-background p-4 text-left transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <Music className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">레슨 예약</p>
                      <p className="text-xs text-muted-foreground">강사 선택 후 시간 예약</p>
                    </div>
                  </button>
                </div>
              )}

              {/* Step: Select time (for practice room) */}
              {bookingStep === "select-time" && reservationType === "practice" && (
                <div>
                  <p className="mb-4 text-xs text-muted-foreground">운영시간 11:00 ~ 22:00</p>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const occupiedRooms = getOccupiedRooms(slot.start)
                      const full = occupiedRooms.length >= 10
                      return (
                        <button
                          key={slot.start}
                          type="button"
                          disabled={full}
                          onClick={() => { setSelectedTime(slot.start); setBookingStep("select-room") }}
                          className={`rounded-lg border py-3 text-center text-sm font-medium transition-colors ${
                            full
                              ? "border-border bg-muted text-muted-foreground/40 cursor-not-allowed"
                              : "border-border bg-background text-foreground hover:border-primary hover:bg-primary/5"
                          }`}
                        >
                          <span>{slot.label}</span>
                          {!full && occupiedRooms.length > 0 && (
                            <span className="block text-[10px] text-muted-foreground">{10 - occupiedRooms.length}실 가능</span>
                          )}
                          {full && <span className="block text-[10px]">마감</span>}
                        </button>
                      )
                    })}
                  </div>
                  <button type="button" onClick={() => setBookingStep("select-type")} className="mt-4 w-full rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                    이전
                  </button>
                </div>
              )}

              {/* Step: Select room */}
              {bookingStep === "select-room" && (
                <div>
                  <p className="mb-1 text-xs text-muted-foreground">{selectedDate.replace(/-/g, ".")} {selectedTime}</p>
                  <p className="mb-4 text-sm font-medium text-foreground">연습실을 선택하세요</p>
                  <div className="grid grid-cols-5 gap-2">
                    {ROOMS.map((room) => {
                      const occupied = getOccupiedRooms(selectedTime).includes(room)
                      return (
                        <button
                          key={room}
                          type="button"
                          disabled={occupied}
                          onClick={() => { setSelectedRoom(room); setBookingStep("confirm") }}
                          className={`flex aspect-square flex-col items-center justify-center rounded-xl border text-center transition-colors ${
                            occupied
                              ? "border-border bg-muted text-muted-foreground/40 cursor-not-allowed"
                              : "border-border bg-background text-foreground hover:border-primary hover:bg-primary/5"
                          }`}
                        >
                          <span className="text-base font-bold">{room}</span>
                          <span className="text-[10px] text-muted-foreground">{occupied ? "예약됨" : "가능"}</span>
                        </button>
                      )
                    })}
                  </div>
                  <button type="button" onClick={() => setBookingStep("select-time")} className="mt-4 w-full rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                    이전
                  </button>
                </div>
              )}

              {/* Step: Select instructor (for lesson) */}
              {bookingStep === "select-instructor" && (
                <div>
                  <p className="mb-4 text-sm text-muted-foreground">강사를 선택하세요</p>
                  <div className="space-y-2">
                    {mockInstructors.map((inst) => (
                      <button
                        key={inst.id}
                        type="button"
                        onClick={() => { setSelectedInstructor(inst.id); setBookingStep("select-time") }}
                        className="flex w-full items-center gap-3 rounded-xl border border-border bg-background p-3.5 text-left transition-colors hover:bg-secondary/50"
                      >
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-[hsl(40,20%,97%)]"
                          style={{ backgroundColor: inst.color }}
                        >
                          {inst.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground">{inst.name}</p>
                          <p className="text-xs text-muted-foreground">{inst.specialty}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => setBookingStep("select-type")} className="mt-4 w-full rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                    이전
                  </button>
                </div>
              )}

              {/* Step: Select time (for lesson) */}
              {bookingStep === "select-time" && reservationType === "lesson" && (
                <div>
                  <p className="mb-1 text-xs text-muted-foreground">
                    {mockInstructors.find((i) => i.id === selectedInstructor)?.name} 선생님
                  </p>
                  <p className="mb-4 text-xs text-muted-foreground">운영시간 11:00 ~ 22:00</p>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const occupied = getOccupiedInstructorTimes(selectedInstructor).includes(slot.start)
                      return (
                        <button
                          key={slot.start}
                          type="button"
                          disabled={occupied}
                          onClick={() => { setSelectedTime(slot.start); setBookingStep("confirm") }}
                          className={`rounded-lg border py-3 text-center text-sm font-medium transition-colors ${
                            occupied
                              ? "border-border bg-muted text-muted-foreground/40 cursor-not-allowed"
                              : "border-border bg-background text-foreground hover:border-primary hover:bg-primary/5"
                          }`}
                        >
                          {slot.label}
                          {occupied && <span className="block text-[10px]">예약됨</span>}
                        </button>
                      )
                    })}
                  </div>
                  <button type="button" onClick={() => setBookingStep("select-instructor")} className="mt-4 w-full rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                    이전
                  </button>
                </div>
              )}

              {/* Step: Confirm */}
              {bookingStep === "confirm" && (
                <div>
                  <div className="mb-5 space-y-3 rounded-xl border border-border bg-background p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">유형</span>
                      <span className="text-sm font-medium text-foreground">
                        {reservationType === "practice" ? "연습실" : "레슨"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">날짜</span>
                      <span className="text-sm font-medium text-foreground">{selectedDate.replace(/-/g, ". ")}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">시간</span>
                      <span className="text-sm font-medium text-foreground">{selectedTime} - {parseInt(selectedTime) + 1}:00</span>
                    </div>
                    {reservationType === "practice" && selectedRoom && (
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">연습실</span>
                        <span className="text-sm font-medium text-foreground">{selectedRoom}번</span>
                      </div>
                    )}
                    {reservationType === "lesson" && (
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">강사</span>
                        <span className="text-sm font-medium text-foreground">
                          {mockInstructors.find((i) => i.id === selectedInstructor)?.name}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setBookingStep(reservationType === "practice" ? "select-room" : "select-time")}
                      className="flex-1 rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      이전
                    </button>
                    <button
                      type="button"
                      onClick={confirmBooking}
                      className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      예약 확정
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
