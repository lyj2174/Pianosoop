"use client"

import React from "react"

import { useState, useMemo } from "react"
import { Search, Plus, X, Phone } from "lucide-react"
import { mockInstructors } from "@/lib/mock-data"
import type { Instructor } from "@/lib/types"

const COLORS = [
  { value: "#3a6b52", label: "숲" },
  { value: "#b87a3d", label: "호박" },
  { value: "#6b5a3a", label: "우드" },
  { value: "#5a6b3a", label: "올리브" },
  { value: "#8b5e3c", label: "어스" },
]

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>(mockInstructors)
  const [search, setSearch] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)

  const filtered = useMemo(() => {
    if (!search) return instructors
    return instructors.filter(
      (i) =>
        i.name.includes(search) ||
        i.phone.includes(search) ||
        i.specialty.includes(search)
    )
  }, [instructors, search])

  const handleAdd = (data: Omit<Instructor, "id">) => {
    setInstructors([
      ...instructors,
      { ...data, id: `i${Date.now()}` },
    ])
    setShowAddModal(false)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-xl font-bold text-foreground sm:text-2xl">강사 관리</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            총 {instructors.length}명의 강사
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          강사 추가
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="이름, 연락처 또는 전공으로 검색"
          className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:max-w-md"
        />
      </div>

      {/* Cards grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((inst) => (
          <div
            key={inst.id}
            className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-[hsl(40,20%,97%)]"
                style={{ backgroundColor: inst.color }}
              >
                {inst.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{inst.name}</p>
                <p className="text-xs text-muted-foreground">{inst.specialty}</p>
              </div>
            </div>

            <div className="space-y-2 rounded-lg border border-border bg-background p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">연락처</span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <Phone className="h-3 w-3 text-muted-foreground" />
                  {inst.phone}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">등록일</span>
                <span className="text-xs font-medium text-foreground">
                  {inst.registeredAt}
                </span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-sm text-muted-foreground">
            검색 결과가 없습니다
          </div>
        )}
      </div>

      {showAddModal && (
        <AddInstructorModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
        />
      )}
    </div>
  )
}

function AddInstructorModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (data: Omit<Instructor, "id">) => void
}) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [specialty, setSpecialty] = useState("")
  const [color, setColor] = useState(COLORS[0].value)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone) return
    onAdd({
      name,
      phone,
      specialty,
      registeredAt: new Date().toISOString().split("T")[0],
      color,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-md border border-border bg-card p-5 sm:p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">강사 추가</h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="inst-name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              이름 *
            </label>
            <input
              id="inst-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="inst-phone" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              연락처 *
            </label>
            <input
              id="inst-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010-0000-0000"
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="inst-spec" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              전공 / 분야
            </label>
            <input
              id="inst-spec"
              type="text"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="예: 클��식, 재즈, 팝"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
              테마 컬러
            </label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-all ${
                    color === c.value
                      ? "border-foreground scale-110"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.label}
                  aria-label={`${c.label} 색상 선택`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
            >
              추가
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
