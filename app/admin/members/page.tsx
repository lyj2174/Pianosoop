"use client"

import React from "react"

import { useState, useMemo } from "react"
import {
  Search,
  Plus,
  X,
  Phone,
  Filter,
} from "lucide-react"
import { mockMembers, mockSubscriptions } from "@/lib/mock-data"
import type { User } from "@/lib/types"

export default function MembersPage() {
  const [members, setMembers] = useState<User[]>(mockMembers)
  const [search, setSearch] = useState("")
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedMember, setSelectedMember] = useState<User | null>(null)

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchSearch =
        m.name.includes(search) || m.phone.includes(search)
      const matchGender =
        genderFilter === "all" || m.gender === genderFilter
      return matchSearch && matchGender
    })
  }, [members, search, genderFilter])

  const getSubscriptionName = (id?: string) => {
    if (!id) return "-"
    return mockSubscriptions.find((s) => s.id === id)?.name || "-"
  }

  const handleAddMember = (newMember: Omit<User, "id" | "role">) => {
    const member: User = {
      ...newMember,
      id: `m${Date.now()}`,
      role: "member",
    }
    setMembers([...members, member])
    setShowAddModal(false)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-xl font-bold text-foreground sm:text-2xl">회원 관리</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            총 {members.length}명의 회원
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          회원 추가
        </button>
      </div>

      {/* Search & Filter bar */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="이름 또는 전화번호로 검색"
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {(["all", "male", "female"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenderFilter(g)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                genderFilter === g
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {g === "all" ? "전체" : g === "male" ? "남성" : "여성"}
            </button>
          ))}
        </div>
      </div>

      {/* Members table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground">
                  이름
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground">
                  연락처
                </th>
                <th className="hidden px-5 py-3 text-left text-xs font-medium text-muted-foreground sm:table-cell">
                  성별
                </th>
                <th className="hidden px-5 py-3 text-left text-xs font-medium text-muted-foreground md:table-cell">
                  수강권
                </th>
                <th className="hidden px-5 py-3 text-left text-xs font-medium text-muted-foreground lg:table-cell">
                  등록일
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((member) => (
                <tr
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className="cursor-pointer border-b border-border last:border-0 transition-colors hover:bg-secondary/20"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                        {member.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {member.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      {member.phone}
                    </span>
                  </td>
                  <td className="hidden px-5 py-3.5 sm:table-cell">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-xs font-medium ${
                        member.gender === "female"
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {member.gender === "female" ? "여" : "남"}
                    </span>
                  </td>
                  <td className="hidden px-5 py-3.5 md:table-cell">
                    <span className="text-sm text-muted-foreground">
                      {getSubscriptionName(member.subscriptionId)}
                    </span>
                  </td>
                  <td className="hidden px-5 py-3.5 lg:table-cell">
                    <span className="text-sm text-muted-foreground">
                      {member.registeredAt}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-sm text-muted-foreground">
                    검색 결과가 없습니다
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <AddMemberModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddMember}
        />
      )}

      {/* Member Detail Modal */}
      {selectedMember && (
        <MemberDetailModal
          member={selectedMember}
          subscriptionName={getSubscriptionName(selectedMember.subscriptionId)}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </div>
  )
}

function AddMemberModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (m: Omit<User, "id" | "role">) => void
}) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [gender, setGender] = useState<"male" | "female">("female")
  const [subscriptionId, setSubscriptionId] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone) return
    onAdd({
      name,
      phone,
      gender,
      registeredAt: new Date().toISOString().split("T")[0],
      subscriptionId: subscriptionId || undefined,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-md border border-border bg-card p-5 sm:p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">회원 추가</h3>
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
            <label htmlFor="member-name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              이름 *
            </label>
            <input
              id="member-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="member-phone" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              휴대폰번호 *
            </label>
            <input
              id="member-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010-0000-0000"
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
              성별
            </label>
            <div className="flex gap-2">
              {(["female", "male"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`flex-1 rounded-lg border py-2 text-sm font-medium transition-colors ${
                    gender === g
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {g === "female" ? "여성" : "남성"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="member-sub" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              수강권
            </label>
            <select
              id="member-sub"
              value={subscriptionId}
              onChange={(e) => setSubscriptionId(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">선택 안함</option>
              {mockSubscriptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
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

function MemberDetailModal({
  member,
  subscriptionName,
  onClose,
}: {
  member: User
  subscriptionName: string
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-md border border-border bg-card p-5 sm:p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">회원 정보</h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-lg font-bold text-accent-foreground">
            {member.name.charAt(0)}
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">{member.name}</p>
            <p className="text-sm text-muted-foreground">{member.phone}</p>
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-background p-4">
          <InfoRow label="성별" value={member.gender === "female" ? "여성" : "남성"} />
          <InfoRow label="등록일" value={member.registeredAt} />
          <InfoRow label="수강권" value={subscriptionName} />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          닫기
        </button>
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  )
}
