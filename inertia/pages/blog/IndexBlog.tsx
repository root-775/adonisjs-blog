// import React, { useState } from 'react'
// import { Link, usePage, router } from '@inertiajs/react'
// import { Head } from '@inertiajs/react'
// import DashboardLayout from '~/pages/layout/dashboardlayout'

// const IndexBlog = () => {
//   // const { blogs, categories } = usePage().props as {
//   //   blogs: {
//   //     data: {
//   //       id: number
//   //       title: string
//   //       content: string
//   //       featuredImage: string | null
//   //       published: boolean
//   //       category: string
//   //       tags: string
//   //       excerpt: string
//   //       metaTitle: string
//   //       metaDescription: string
//   //       created_at: string
//   //     }[]
//   //     meta: {
//   //       total: number
//   //       per_page: number
//   //       current_page: number
//   //       last_page: number
//   //     }
//   //   }
//   //   categories: string[]
//   // }

//   const { blogs, categories } = usePage().props

// const [filters, setFilters] = useState({
//   search: '',
//   category: '',
//   status: '',
// })

// // Handle Delete
// const handleDelete = (id: number) => {
//   if (confirm('Are you sure you want to delete this blog?')) {
//     router.delete(`/blogs/${id}`)
//   }
// }

// // Handle Filter Change
// const handleFilterChange = (key: string, value: string) => {
//   setFilters((prev) => ({ ...prev, [key]: value }))
//   router.get('/blogs', { ...filters, [key]: value }, { preserveState: true })
// }

// // Handle Pagination
// const changePage = (page: number) => {
//   router.get('/blogs', { ...filters, page }, { preserveState: true })
// }
//   return (
// <DashboardLayout>
//   <div className="mx-auto max-w-7xl p-6">
//     {/* Header */}
//     <div className="mb-6 flex items-center justify-between">
//       <h1 className="text-2xl font-bold text-gray-800">All blogs</h1>
//       <Link
//         href="/blog/create"
//         className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700"
//       >
//         + Add blog
//       </Link>
//     </div>

//     {/* Search & Filters */}
//     <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
//       <input
//         type="text"
//         placeholder="Search by title..."
//         value={filters.search}
//         onChange={(e) => handleFilterChange('search', e.target.value)}
//         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
//       />

//       <select
//         value={filters.category}
//         onChange={(e) => handleFilterChange('category', e.target.value)}
//         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
//       >
//         <option value="">All Categories</option>
//         {categories.map((cat, i) => (
//           <option key={i} value={cat}>
//             {cat}
//           </option>
//         ))}
//       </select>

//       <select
//         value={filters.status}
//         onChange={(e) => handleFilterChange('status', e.target.value)}
//         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
//       >
//         <option value="">All Status</option>
//         <option value="published">Published</option>
//         <option value="draft">Draft</option>
//       </select>
//     </div>

//     {/* Table */}
//     <div className="overflow-x-auto rounded-xl border border-gray-200 shadow">
//       <table className="min-w-full divide-y divide-gray-200 text-sm">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Title</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Excerpt</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Category</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Tags</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Featured Image</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Meta Title</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Meta Description</th>
//             <th className="px-4 py-3 text-center font-medium text-gray-600">Status</th>
//             <th className="px-4 py-3 text-left font-medium text-gray-600">Created</th>
//             <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-gray-100 bg-white">
//           {/* {blogs.data.length > 0 ? (
//           blogs.data.map((blog) => (
//             <tr key={blog.id}>
//               <td className="px-4 py-3 font-medium text-gray-800">{blog.title}</td>
//               <td className="px-4 py-3 text-gray-600">{blog.excerpt || '—'}</td>
//               <td className="px-4 py-3 text-gray-600">{blog.category || '—'}</td>
//               <td className="px-4 py-3 text-gray-600">{blog.tags || '—'}</td>
//               <td className="px-4 py-3">
//                 {blog.featuredImage ? (
//                   <img
//                     src={blog.featuredImage}
//                     alt="Featured"
//                     className="h-12 w-12 rounded object-cover"
//                   />
//                 ) : (
//                   <span className="text-gray-400">—</span>
//                 )}
//               </td>
//               <td className="px-4 py-3 text-gray-600">{blog.metaTitle || '—'}</td>
//               <td className="px-4 py-3 text-gray-600 truncate max-w-xs">
//                 {blog.metaDescription || '—'}
//               </td>
//               <td className="px-4 py-3 text-center">
//                 {blog.published ? (
//                   <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
//                     Published
//                   </span>
//                 ) : (
//                   <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
//                     Draft
//                   </span>
//                 )}
//               </td>
//               <td className="px-4 py-3 text-gray-600">
//                 {new Date(blog.createdAt).toLocaleDateString()}
//               </td>
//               <td className="px-4 py-3 text-right">
//                 <div className="flex justify-end gap-2">
//                   <Link
//                     href={`/blogs/${blog.id}/edit`}
//                     className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100"
//                   >
//                     Edit
//                   </Link>
//                   <Link
//                     href={`/blogs/${blog.id}`}
//                     className="rounded-md bg-gray-50 px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100"
//                   >
//                     View
//                   </Link>
//                   <button
//                     onClick={() => handleDelete(blog.id)}
//                     className="rounded-md bg-red-50 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-100"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))
//         ) : (
//           <tr>
//             <td colSpan={10} className="px-6 py-10 text-center text-sm text-gray-500">
//               No blogs found.{' '}
//               <Link href="/blogs/create" className="text-indigo-600 hover:underline">
//                 Create one now
//               </Link>
//               .
//             </td>
//           </tr>
//         )} */}
//         </tbody>
//       </table>
//     </div>

//     {/* Pagination */}
//     {/* <div className="mt-6 flex items-center justify-center gap-2">
//     {Array.from({ length: blogs.meta.last_page }, (_, i) => i + 1).map((page) => (
//       <button
//         key={page}
//         onClick={() => changePage(page)}
//         className={`rounded-md px-3 py-1 text-sm font-medium ${
//           page === blogs.meta.current_page
//             ? 'bg-indigo-600 text-white'
//             : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//         }`}
//       >
//         {page}
//       </button>
//     ))}
//   </div> */}
//   </div>
// </DashboardLayout>
//   )
// }

// export default IndexBlog

import React, { useState } from 'react'
import { Link, usePage, router } from '@inertiajs/react'
import { Head } from '@inertiajs/react'
import DashboardLayout from '~/pages/layout/dashboardlayout'
import BlogPagination from '~/components/BlogPagination'

type Category = {
  id: number
  name?: string | null
  slug?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}
type Tag = {
  id: number
  name?: string | null
  slug?: string | null
  createdAt?: string
  updatedAt?: string
}

type Blog = {
  id: number
  name: string
  categoryId: number | null
  tags: Tag[] | null
  content: string | null
  createdAt: string | null
  excerpt: string | null
  featuredImage: string | null
  metaDescription: string | null
  metaTitle: string | null
  published: boolean | null
  title: string | null
  updatedAt: string | null
  category?: Category[] | null
}

type BlogsResponse = {
  data: Blog[]
  meta: {
    total: number
    perPage: number
    currentPage: number
    lastPage: number
  }
}

type PageProps = {
  blogs: BlogsResponse
  categories: Category[]
}

const IndexBlog = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
  })
  // Handle Delete
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      router.delete(`/blog/${id}/delete`)
    }
  }

  // Handle Filter Change
  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    router.get('/blog', { ...filters, [key]: value }, { preserveState: true })
  }

  // Handle Pagination
  const changePage = (page: number) => {
    router.get(
      '/blog',
      { ...filters, page },
      {
        preserveState: true, // Keeps the current component state
        replace: true, // Does not push to history
        onSuccess: () => {
          // Scroll smoothly to top
          window.scrollTo({ top: 0, behavior: 'smooth' })
        },
      }
    )
  }

  const { blogs, categories } = usePage<PageProps>().props
  console.log(blogs)

  return (
    <>
      <DashboardLayout>
        <div className="mx-auto max-w-7xl p-6">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">All blogs</h1>
            <Link
              href="/blog/create"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700"
            >
              + Add blog
            </Link>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Search by title..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />

            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="">All Categories</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat.id}>
                  {cat?.name}
                </option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Title</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Excerpt</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Category</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Tags</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Featured Image</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Meta Title</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">
                    Meta Description
                  </th>
                  <th className="px-4 py-3 text-center font-medium text-gray-600">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Created</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {blogs.data.length > 0 ? (
                  blogs.data.map((blog) => (
                    <tr key={blog.id}>
                      <td className="px-4 py-3 font-medium text-gray-800">{blog.title}</td>
                      <td className="px-4 py-3 text-gray-600">{blog.excerpt || '—'}</td>
                      {/* <td className="px-4 py-3 text-gray-600">{blog.category || '—'}</td> */}
                      <td className="px-4 py-3 text-gray-600">
                        {/* { blog.category ? blog.category.map((item) => item.name).join(', ') : '—'} */}
                        {blog.category ? blog.category.name : '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {blog.tags ? blog.tags.map((item) => item.name).join(', ') : '—'}
                      </td>
                      <td className="px-4 py-3">
                        {blog.featuredImage ? (
                          <img
                            src={blog.featuredImage}
                            alt="Featured"
                            className="h-12 w-12 rounded object-cover"
                          />
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{blog.metaTitle || '—'}</td>
                      <td className="px-4 py-3 text-gray-600 truncate max-w-xs">
                        {blog.metaDescription || '—'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {blog.published ? (
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            Published
                          </span>
                        ) : (
                          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                            Draft
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/blog/${blog.id}/edit`}
                            className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100"
                          >
                            Edit
                          </Link>
                          <Link
                            href={`/blog/${blog.id}`}
                            className="rounded-md bg-gray-50 px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => handleDelete(blog.id)}
                            className="rounded-md bg-red-50 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-100"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="px-6 py-10 text-center text-sm text-gray-500">
                      No blogs found.{' '}
                      <Link href="/blogs/create" className="text-indigo-600 hover:underline">
                        Create one now
                      </Link>
                      .
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: blogs.meta.lastPage }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => changePage(page)}
                className={`rounded-md px-3 py-1 text-sm font-medium ${
                  page === blogs.meta.currentPage
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {page}
              </button>
            ))}

            <BlogPagination meta={blogs.meta} filters={filters} />

          </div>

        </div>
      </DashboardLayout>
    </>
  )
}

export default IndexBlog
