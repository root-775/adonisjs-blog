// resources/js/Pages/Blogs/Show.tsx
import { Link } from '@inertiajs/react'

interface BlogDetailProps {
  blog: {
    id: number
    title: string
    content: string
    featuredImage: string | null
    createdAt: string
    category?: { id: number; name: string }
    tags?: { id: number; name: string }[]
  }
  relatedBlogs?: {
    id: number
    title: string
    featuredImage: string | null
  }[]
}

export default function BlogDetail({ blog, relatedBlogs }: BlogDetailProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="text-2xl font-bold tracking-wide">
            MiniBlog
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/blogs" className="hover:underline">Blogs</Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Blog Detail */}
        <div className="md:col-span-3 bg-white p-6 rounded-lg shadow">
          {blog.featuredImage && (
            <img
              src={'/'+blog.featuredImage}
              alt={blog.title}
              className="w-full h-72 object-cover rounded-lg mb-6"
            />
          )}

          <h1 className="text-3xl font-bold text-gray-900">{blog.title}</h1>

          <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            {blog.category && (
              <span className="px-2 py-1 bg-gray-100 rounded-lg text-gray-700">
                {blog.category.name}
              </span>
            )}
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded-lg text-sm"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Content */}
          <article
            className="prose max-w-none mt-6"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Related Blogs */}
          {relatedBlogs && relatedBlogs.length > 0 && (
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold mb-3">Related Posts</h3>
              <ul className="space-y-3">
                {relatedBlogs.map((rb) => (
                  <li key={rb.id} className="flex items-center gap-3">
                    {rb.featuredImage && (
                      <img
                        src={rb.featuredImage}
                        alt={rb.title}
                        className="w-14 h-14 object-cover rounded"
                      />
                    )}
                    <Link
                      href={`/blogs/${rb.id}`}
                      className="text-sm font-medium hover:underline text-gray-700"
                    >
                      {rb.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center text-sm py-4 mt-6 border-t">
        <p className="text-gray-600">
          © {new Date().getFullYear()} MiniBlog. Built with ❤️ using AdonisJS +
          React.
        </p>
      </footer>
    </div>
  )
}
