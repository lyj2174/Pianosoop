"use client"

import React from "react"

import { useState } from "react"
import { Plus, Pin, X, ChevronRight } from "lucide-react"
import { mockPosts } from "@/lib/mock-data"
import type { BoardPost } from "@/lib/types"

export default function BoardPage() {
  const [posts, setPosts] = useState<BoardPost[]>(mockPosts)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<BoardPost | null>(null)

  const sortedPosts = [...posts].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const handleAdd = (data: Omit<BoardPost, "id" | "authorName" | "createdAt">) => {
    const post: BoardPost = {
      ...data,
      id: `p${Date.now()}`,
      authorName: "관리자",
      createdAt: new Date().toISOString().split("T")[0],
    }
    setPosts([...posts, post])
    setShowAddModal(false)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-xl font-bold text-foreground sm:text-2xl">게시판</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            공지사항 및 안내
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          글 작성
        </button>
      </div>

      {/* Posts list */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {sortedPosts.map((post, idx) => (
          <button
            key={post.id}
            type="button"
            onClick={() => setSelectedPost(post)}
            className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/20 ${
              idx < sortedPosts.length - 1 ? "border-b border-border" : ""
            }`}
          >
            {post.pinned && (
              <Pin className="h-3.5 w-3.5 shrink-0 rotate-45 text-primary" />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                {post.pinned && (
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                    고정
                  </span>
                )}
                <h3 className="truncate text-sm font-medium text-foreground">
                  {post.title}
                </h3>
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{post.authorName}</span>
                <span>{post.createdAt}</span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/30" />
          </button>
        ))}

        {sortedPosts.length === 0 && (
          <div className="py-16 text-center text-sm text-muted-foreground">
            게시글이 없습니다
          </div>
        )}
      </div>

      {/* Post detail */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
          <div className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-lg border border-border bg-card p-5 sm:p-6 shadow-lg">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  {selectedPost.pinned && (
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      고정
                    </span>
                  )}
                  <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">
                    {selectedPost.title}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground">
                  {selectedPost.authorName} | {selectedPost.createdAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="whitespace-pre-wrap rounded-lg border border-border bg-background p-4 text-sm leading-relaxed text-foreground">
              {selectedPost.content}
            </div>

            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              className="mt-5 w-full rounded-lg border border-border py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* Add post modal */}
      {showAddModal && (
        <AddPostModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
        />
      )}
    </div>
  )
}

function AddPostModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (data: Omit<BoardPost, "id" | "authorName" | "createdAt">) => void
}) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [pinned, setPinned] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !content) return
    onAdd({ title, content, pinned })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl sm:max-w-lg border border-border bg-card p-5 sm:p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">글 작성</h3>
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
            <label htmlFor="post-title" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              제목 *
            </label>
            <input
              id="post-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="post-content" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              내용 *
            </label>
            <textarea
              id="post-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={6}
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm leading-relaxed text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={pinned}
              onChange={(e) => setPinned(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary accent-primary"
            />
            <span className="text-sm text-foreground">상단 고정</span>
          </label>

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
              작성
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
