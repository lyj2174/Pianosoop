"use client"

import React from "react"

import { useState } from "react"
import { Plus, X, Ticket } from "lucide-react"
import { mockSubscriptions } from "@/lib/mock-data"
import type { Subscription } from "@/lib/types"

function formatPrice(price: number) {
  return price.toLocaleString("ko-KR") + "원"
}

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions)
  const [showAddModal, setShowAddModal] = useState(false)

  const handleAdd = (data: Omit<Subscription, "id" | "remainingLessons">) => {
    setSubscriptions([
      ...subscriptions,
      {
        ...data,
        id: `s${Date.now()}`,
        remainingLessons: data.totalLessons,
      },
    ])
    setShowAddModal(false)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-xl font-bold text-foreground sm:text-2xl">수강권 관리</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            회원 등록 시 부여할 수강권을 관리합니다
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          수강권 추가
        </button>
      </div>

      {/* Subscription cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subscriptions.map((sub) => (
          <div
            key={sub.id}
            className="group relative overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
          >
            {/* Top accent */}
            <div className="h-1 w-full bg-primary" />

            <div className="p-5">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Ticket className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-bold text-foreground">{sub.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {sub.durationMonths}개월
                  </p>
                </div>
                <span className="font-serif text-lg font-bold text-foreground">
                  {formatPrice(sub.price)}
                </span>
              </div>

              <div className="space-y-2.5 rounded-lg border border-border bg-background p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">총 레슨 횟수</span>
                  <span className="text-sm font-bold text-foreground">
                    {sub.totalLessons}회
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">기간</span>
                  <span className="text-sm font-medium text-foreground">
                    {sub.durationMonths}개월
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">회당 가격</span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {formatPrice(Math.round(sub.price / sub.totalLessons))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <AddSubscriptionModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
        />
      )}
    </div>
  )
}

function AddSubscriptionModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (data: Omit<Subscription, "id" | "remainingLessons">) => void
}) {
  const [name, setName] = useState("")
  const [totalLessons, setTotalLessons] = useState("")
  const [durationMonths, setDurationMonths] = useState("")
  const [price, setPrice] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !totalLessons || !durationMonths || !price) return
    onAdd({
      name,
      totalLessons: parseInt(totalLessons),
      durationMonths: parseInt(durationMonths),
      price: parseInt(price),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-md border border-border bg-card p-5 sm:p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">수강권 추가</h3>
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
            <label htmlFor="sub-name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              수강권 이름 *
            </label>
            <input
              id="sub-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: 기본반 (주1회)"
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sub-lessons" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                레슨 횟수 *
              </label>
              <input
                id="sub-lessons"
                type="number"
                min="1"
                value={totalLessons}
                onChange={(e) => setTotalLessons(e.target.value)}
                placeholder="4"
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="sub-months" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                기간 (개월) *
              </label>
              <input
                id="sub-months"
                type="number"
                min="1"
                value={durationMonths}
                onChange={(e) => setDurationMonths(e.target.value)}
                placeholder="1"
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sub-price" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              가격 (원) *
            </label>
            <input
              id="sub-price"
              type="number"
              min="0"
              step="10000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="200000"
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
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
