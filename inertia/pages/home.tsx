// // resources/js/Pages/Home.tsx
// import { useForm, Link } from '@inertiajs/react'

// interface Blog {
//   id: number
//   title: string
//   excerpt: string | null
//   featuredImage: string | null
//   createdAt: string
//   category?: { id: number; name: string }
//   tags?: { id: number; name: string }[]
// }

// type BlogsResponse = {
//   data: Blog[]
//   meta: {
//     total: number
//     per_page: number
//     current_page: number
//     last_page: number
//   }
// }

// interface HomeProps {
//   blogs: BlogsResponse
//   categories: { id: number; name: string }[]
//   tags: { id: number; name: string }[]
//   filters: {
//     search?: string
//     categoryId?: number
//     tagId?: number
//   }
// }



// export default function Home({ blogs, categories, tags, filters }: HomeProps) {
//   console.log(blogs);
  
//   const { data, setData, get } = useForm({
//     search: filters.search || '',
//     categoryId: filters.categoryId || '',
//     tagId: filters.tagId || '',
//   })

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault()
//     get('/', { preserveState: true, replace: true })
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-4 gap-6">
//       {/* Main Content */}
//       <div className="md:col-span-3 space-y-6">
//         {/* Search Bar */}
//         <form
//           onSubmit={handleSearch}
//           className="flex items-center gap-2 bg-white shadow p-3 rounded-lg"
//         >
//           <input
//             type="text"
//             value={data.search}
//             onChange={(e) => setData('search', e.target.value)}
//             placeholder="Search blogs..."
//             className="flex-1 px-3 py-2 border rounded-lg focus:ring focus:ring-indigo-300"
//           />
//           <button
//             type="submit"
//             className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
//           >
//             Search
//           </button>
//         </form>

//         {/* Blog List */}
//         {blogs.data.length > 0 ? (
//           blogs.data.map((blog) => (
//             <div
//               key={blog.id}
//               className="bg-white shadow rounded-xl overflow-hidden flex flex-col md:flex-row"
//             >
//               {blog.featuredImage && (
//                 <img
//                   src={blog.featuredImage}
//                   alt={blog.title}
//                   className="w-full md:w-48 h-40 object-cover"
//                 />
//               )}
//               <div className="p-4 flex-1">
//                 <h2 className="text-xl font-semibold">
//                   <Link href={`/blogs/${blog.id}`} className="hover:underline">
//                     {blog.title}
//                   </Link>
//                 </h2>
//                 <p className="text-gray-600 mt-2">{blog.excerpt}</p>
//                 <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-500">
//                   {blog.category && (
//                     <span className="px-2 py-1 bg-gray-100 rounded-lg">{blog.category.name}</span>
//                   )}
//                   {blog.tags?.map((tag) => (
//                     <span
//                       key={tag.id}
//                       className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded-lg"
//                     >
//                       #{tag.name}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-500">No blogs found.</p>
//         )}
//       </div>

//       {/* Sidebar */}
//       <div className="space-y-6">
//         {/* Category Filter */}
//         <div className="bg-white p-4 rounded-lg shadow">
//           <h3 className="font-semibold mb-3">Categories</h3>
//           <ul className="space-y-2">
//             {categories.map((cat) => (
//               <li key={cat.id}>
//                 <button
//                   onClick={() => {
//                     setData('categoryId', cat.id)
//                     get('/', { preserveState: true, replace: true })
//                   }}
//                   className={`block w-full text-left px-2 py-1 rounded ${
//                     filters.categoryId === cat.id ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100'
//                   }`}
//                 >
//                   {cat.name}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Tag Filter */}
//         <div className="bg-white p-4 rounded-lg shadow">
//           <h3 className="font-semibold mb-3">Tags</h3>
//           <div className="flex flex-wrap gap-2">
//             {tags.map((tag) => (
//               <button
//                 key={tag.id}
//                 onClick={() => {
//                   setData('tagId', tag.id)
//                   get('/', { preserveState: true, replace: true })
//                 }}
//                 className={`px-2 py-1 rounded-lg text-sm ${
//                   filters.tagId === tag.id
//                     ? 'bg-indigo-600 text-white'
//                     : 'bg-gray-100 hover:bg-gray-200'
//                 }`}
//               >
//                 #{tag.name}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* {blogs.meta && (
//         <div className="flex justify-center mt-6 space-x-2">
//           {blogs.meta.links.map((link, idx) => (
//             <Link
//               key={idx}
//               href={link.url || '#'}
//               className={`px-3 py-1 rounded ${
//                 link.active ? 'bg-indigo-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
//               }`}
//             >
//               {link.label}
//             </Link>
//           ))}
//         </div>
//       )} */}
      
//     </div>
//   )
// }




// resources/js/Pages/Home.tsx
import { useForm, Link } from '@inertiajs/react'

interface Blog {
  id: number
  title: string
  slug: string
  excerpt: string | null
  featuredImage: string | null
  createdAt: string
  category?: { id: number; name: string }
  tags?: { id: number; name: string }[]
}

type BlogsResponse = {
  data: Blog[]
  meta: {
    total: number
    per_page: number
    current_page: number
    last_page: number
  }
}


interface HomeProps {
  blogs: BlogsResponse
  categories: { id: number; name: string }[]
  tags: { id: number; name: string }[]
  filters: {
    search?: string
    categoryId?: number
    tagId?: number
  }
  auth?: { user?: { id: number; fullName: string } }
}

export default function Home({ blogs, categories, tags, filters, auth }: HomeProps) {
  const { data, setData, get } = useForm({
    search: filters.search || '',
    categoryId: filters.categoryId || '',
    tagId: filters.tagId || '',
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    get('/', { preserveState: true, replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="text-2xl font-bold tracking-wide">
            MiniBlog
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            {auth?.user ? (
              <>
                <Link href="/dashboard" className="hover:underline">
                  Dashboard
                </Link>
                <Link href="/profile" className="hover:underline">
                  Profile
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:underline">
                  Login
                </Link>
                <Link href="/register" className="hover:underline">
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Blog Section */}
        <div className="md:col-span-3 space-y-6">
          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 bg-white shadow p-3 rounded-lg"
          >
            <input
              type="text"
              value={data.search}
              onChange={(e) => setData('search', e.target.value)}
              placeholder="🔍 Search blogs..."
              className="flex-1 px-3 py-2 border rounded-lg focus:ring focus:ring-indigo-300"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Search
            </button>
          </form>

          {/* Blog List */}
          {blogs.data.length > 0 ? (
            blogs.data.map((blog) => (
              <div
                key={blog.id}
                className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition flex flex-col md:flex-row"
              >
                {blog.featuredImage && (
                  <img
                    src={blog.featuredImage}
                    alt={blog.title}
                    className="w-full md:w-48 h-40 object-cover"
                  />
                )}
                <div className="p-4 flex-1">
                  <h2 className="text-xl font-semibold text-indigo-700">
                    <Link href={`/blogs/${blog.slug}`} className="hover:underline">
                      {blog.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 mt-2">{blog.excerpt}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-500">
                    {blog.category && (
                      <span className="px-2 py-1 bg-gray-100 rounded-lg">
                        {blog.category.name}
                      </span>
                    )}
                    {blog.tags?.map((tag) => (
                      <span
                        key={tag.id}
                        className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded-lg"
                      >
                        #{tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No blogs found.</p>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Category Filter */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-3">📂 Categories</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      setData('categoryId', cat.id)
                      get('/', { preserveState: true, replace: true })
                    }}
                    className={`block w-full text-left px-2 py-1 rounded ${
                      filters.categoryId === cat.id
                        ? 'bg-indigo-600 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tag Filter */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-3">🏷️ Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag.id}
                  onClick={() => {
                    setData('tagId', tag.id)
                    get('/', { preserveState: true, replace: true })
                  }}
                  className={`px-2 py-1 rounded-lg text-sm ${
                    filters.tagId === tag.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  #{tag.name}
                </button>
              ))}
            </div>
          </div>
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
