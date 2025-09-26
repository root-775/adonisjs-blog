// import React from 'react'
// import { useForm } from '@inertiajs/react'
// import { CKEditor } from '@ckeditor/ckeditor5-react'
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
// import DashboardLayout from '~/pages/layout/dashboardlayout'

// export default function CreatePost() {
//   const { data, setData, post, processing, errors } = useForm({
//     title: '',
//     content: '',
//     featuredImage: null as File | null,
//     published: false,
//   })

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()

//     const formData = new FormData()
//     formData.append('title', data.title)
//     formData.append('content', data.content)
//     if (data.featuredImage) {
//       formData.append('featuredImage', data.featuredImage)
//     }
//     formData.append('published', data.published ? 'true' : 'false')

//     post('/posts', { data: formData })
//   }

//   return (
//     <DashboardLayout>
//       <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
//         <h2 className="mb-6 text-2xl font-bold text-gray-800">Create New Post</h2>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Title */}
//           <div>
//             <label htmlFor="title" className="block text-sm font-medium text-gray-700">
//               Title
//             </label>
//             <input
//               id="title"
//               type="text"
//               value={data.title}
//               onChange={(e) => setData('title', e.target.value)}
//               className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
//               placeholder="Enter blog title"
//               required
//             />
//             {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
//           </div>

//           {/* Content */}
//           {/* <div>
//           <label
//             htmlFor="content"
//             className="block text-sm font-medium text-gray-700"
//           >
//             Content
//           </label>
//           <textarea
//             id="content"
//             rows={6}
//             value={data.content}
//             onChange={(e) => setData("content", e.target.value)}
//             className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
//             placeholder="Write your blog content..."
//             required
//           />
//           {errors.content && (
//             <p className="mt-1 text-sm text-red-500">{errors.content}</p>
//           )}
//         </div> */}

//           <div>
//             <label htmlFor="content" className="block text-sm font-medium text-gray-700">
//               Content
//             </label>
//             <CKEditor
//               editor={ClassicEditor}
//               data={data.content}
//               onChange={(_, editor) => {
//                 setData('content', editor.getData())
//               }}
//               onReady={(editor) => {
//                 editor.editing.view.change((writer) => {
//                   writer.setStyle('min-height', '400px', editor.editing.view.document.getRoot())
//                 })
//               }}
//             />
//             {errors.content && <p className="mt-1 text-sm text-red-500">{errors.content}</p>}
//           </div>

//           {/* Featured Image */}
//           <div>
//             <label htmlFor="featuredImage" className="block text-sm font-medium text-gray-700">
//               Featured Image
//             </label>
//             <input
//               id="featuredImage"
//               type="file"
//               accept="image/*"
//               onChange={(e) => setData('featuredImage', e.target.files?.[0] || null)}
//               className="mt-1 block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-white hover:file:bg-indigo-700"
//             />
//             {errors.featuredImage && (
//               <p className="mt-1 text-sm text-red-500">{errors.featuredImage}</p>
//             )}
//           </div>

//           {/* Published toggle */}
//           <div className="flex items-center gap-2">
//             <input
//               id="published"
//               type="checkbox"
//               checked={data.published}
//               onChange={(e) => setData('published', e.target.checked)}
//               className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
//             />
//             <label htmlFor="published" className="text-sm text-gray-700">
//               Publish immediately
//             </label>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={processing}
//             className="w-full rounded-lg bg-indigo-600 py-2.5 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50"
//           >
//             {processing ? 'Creating...' : 'Create Post'}
//           </button>
//         </form>
//       </div>
//     </DashboardLayout>
//   )
// }

import React from 'react'
import { useForm } from '@inertiajs/react'
import { CKEditor } from '@ckeditor/ckeditor5-react'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import DashboardLayout from '~/pages/layout/dashboardlayout'
import { usePage } from '@inertiajs/react'
import Select from 'react-select'

type Category = {
  id: number
  name: string
  slug: string
  created_at?: string
  updated_at?: string
}

type Tag = {
  id: number
  name: string
}

type PageProps = {
  categories: Category[]
  tags: Tag[]
}

export default function CreatePost() {
  const { categories, tags } = usePage<PageProps>().props
  const { data, setData, post, processing, errors } = useForm({
    title: '',
    content: '',
    featuredImage: null as File | null,
    published: false,
    category: '',
    tags: [] as number[],  // only IDs
    excerpt: '',
    metaTitle: '',
    metaDescription: '',
  })

  // react-select needs options like { value, label }
  const tagOptions = tags.map((tag) => ({
    value: tag.id,
    label: tag.name,
  }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('content', data.content)
    if (data.featuredImage) {
      formData.append('featuredImage', data.featuredImage)
    }
    formData.append('published', data.published ? 'true' : 'false')
    formData.append('category', data.category)
    formData.append('tags', data.tags)
    formData.append('excerpt', data.excerpt)
    formData.append('metaTitle', data.metaTitle)
    formData.append('metaDescription', data.metaDescription)

    post('/blog/create', { data: formData })
  }

  return (
    <DashboardLayout>
      <div className="mx-auto rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold text-gray-800">Create New Post</h2>

        <form onSubmit={handleSubmit} className="space-y-6 grid grid-cols-2 gap-4">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={data.title}
              onChange={(e) => setData('title', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter blog title"
              required
            />
            {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
          </div>

          {/* Excerpt */}
          <div>
            <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700">
              Excerpt
            </label>
            <textarea
              id="excerpt"
              rows={3}
              value={data.excerpt}
              onChange={(e) => setData('excerpt', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              placeholder="Write a short summary for your blog..."
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              value={data.category}
              onChange={(e) => setData('category', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <>
                  <option value={category.id}>{category.name}</option>
                </>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
              Tags
            </label>
            <Select
              id="tags"
              isMulti
              isSearchable
              options={tagOptions}
              value={tagOptions.filter((option) => data.tags.includes(option.value))}
              onChange={(selected) =>
                setData(
                  'tags',
                  (selected as { value: number; label: string }[]).map((s) => s.value)
                )
              }
              className="mt-1"
              classNamePrefix="react-select"
              placeholder="Select tags..."
            />
          </div>

          {/* Featured Image */}
          <div>
            <label htmlFor="featuredImage" className="block text-sm font-medium text-gray-700">
              Featured Image
            </label>
            <input
              id="featuredImage"
              type="file"
              accept="image/*"
              onChange={(e) => setData('featuredImage', e.target.files?.[0] || null)}
              className="mt-1 block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-white hover:file:bg-indigo-700"
            />
          </div>

          {/* Meta Title */}
          <div>
            <label htmlFor="metaTitle" className="block text-sm font-medium text-gray-700">
              Meta Title
            </label>
            <input
              id="metaTitle"
              type="text"
              value={data.metaTitle}
              onChange={(e) => setData('metaTitle', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              placeholder="SEO meta title"
            />
          </div>

          {/* Meta Description */}
          <div>
            <label htmlFor="metaDescription" className="block text-sm font-medium text-gray-700">
              Meta Description
            </label>
            <textarea
              id="metaDescription"
              rows={3}
              value={data.metaDescription}
              onChange={(e) => setData('metaDescription', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              placeholder="SEO meta description"
            />
          </div>

          {/* Content */}
          <div className="col-span-2">
            <label htmlFor="content" className="block text-sm font-medium text-gray-700">
              Content
            </label>
            <CKEditor
              editor={ClassicEditor}
              data={data.content}
              onChange={(_, editor) => {
                setData('content', editor.getData())
              }}
              onReady={(editor) => {
                editor.editing.view.change((writer) => {
                  writer.setStyle('min-height', '400px', editor.editing.view.document.getRoot())
                })
              }}
            />
            {errors.content && <p className="mt-1 text-sm text-red-500">{errors.content}</p>}
          </div>

          {/* Published toggle */}
          <div className="flex items-center gap-2">
            <input
              id="published"
              type="checkbox"
              checked={data.published}
              onChange={(e) => setData('published', e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="published" className="text-sm text-gray-700">
              Publish immediately
            </label>
          </div>
          {/* Submit */}
          <button
            type="submit"
            disabled={processing}
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            {processing ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
