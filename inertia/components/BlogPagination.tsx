// components/BlogPagination.tsx
import { router } from '@inertiajs/react'

interface PaginationProps {
  meta: {
    currentPage: number
    lastPage: number
  }
  filters?: Record<string, any>
}

export default function BlogPagination({ meta, filters = {} }: PaginationProps) {
  const changePage = (page: number) => {
    router.get(
      '/blog',
      { page, ...filters },
      {
        preserveState: true, // keep component state
        replace: true,       // no new history entry
        onSuccess: () => {
          window.scrollTo({ top: 0, behavior: 'smooth' }) // smooth scroll
        },
      }
    )
  }

  // Generate page numbers
  const pages = Array.from({ length: meta.lastPage }, (_, i) => i + 1)

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => changePage(page)}
          className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
            page === meta.currentPage
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  )
}
