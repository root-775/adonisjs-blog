import React, { PropsWithChildren } from 'react'
import { Link, usePage } from '@inertiajs/react'

export default function DashboardLayout({ children }: PropsWithChildren) {
  const { url } = usePage()

  const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/blog', label: 'Posts' },
    { href: '/categories', label: 'Category' },
    { href: '/tags', label: 'Tags' },
    { href: '/user/profile', label: 'Profile' },
    { href: '/settings', label: 'Settings' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="flex h-16 items-center justify-center border-b">
          <h1 className="text-xl font-bold text-indigo-600">Mini Blog</h1>
        </div>
        <nav className="mt-6 px-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-lg px-4 py-2 ${
                    url.startsWith(item.href)
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-indigo-100 hover:text-indigo-700'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">Dashboard</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Hi, User</span>
            <Link
              href="/user/logout"
              method="post"
              as="button"
              className="rounded-lg bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600"
            >
              Logout
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
