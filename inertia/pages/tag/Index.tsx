import React, { useState } from 'react'
import { Link, usePage, router } from '@inertiajs/react'
import DashboardLayout from '~/pages/layout/dashboardlayout'

type Tag = {
  id: number
  name: string
  slug: string
  created_at: string
}

export default function Index() {
  const { tags } = usePage().props as { tags: Tag[] }
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ id: null as number | null, name: '', slug: '' })

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.id) {
      router.put(`/tags/update/${formData.id}`, formData, {
        onSuccess: () => {
          setShowModal(false)
          setFormData({ id: null, name: '', slug: '' })
        },
      })
    } else {
      router.post('/tags/create', formData, {
        onSuccess: () => {
          setShowModal(false)
          setFormData({ id: null, name: '', slug: '' })
        },
      })
    }
  }

  // Handle delete
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this tag?')) {
      router.delete(`/tags/delete/${id}`)
    }
  }

  // Open modal for edit
  const openEditModal = (tag: Tag) => {
    setFormData({ id: tag.id, name: tag.name, slug: tag.slug })
    setShowModal(true)
  }

  // Open modal for add
  const openAddModal = () => {
    setFormData({ id: null, name: '', slug: '' })
    setShowModal(true)
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Tags</h1>
          <button
            onClick={openAddModal}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700"
          >
            + Add Tag
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">ID</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Slug</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Created</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {tags.length > 0 ? (
                tags.map((tag) => (
                  <tr key={tag.id}>
                    <td className="px-4 py-3 text-gray-800">{tag.id}</td>
                    <td className="px-4 py-3 text-gray-800">{tag.name}</td>
                    <td className="px-4 py-3 text-gray-600">{tag.slug}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(tag.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditModal(tag)}
                          className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(tag.id)}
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
                  <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-500">
                    No tags found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                {formData.id ? 'Edit Tag' : 'Add Tag'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                    required
                  />
                </div>
                {/* <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div> */}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                  >
                    {formData.id ? 'Update' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
