// resources/js/Pages/auth/Profile.tsx
import { useForm } from '@inertiajs/react'
import DashboardLayout from '~/pages/layout/dashboardlayout'

interface ProfileProps {
  user: {
    id: number
    fullName: string
    email: string
    role: string
    createdAt: string
    updatedAt: string
  }
}

export default function Profile({ user }: ProfileProps) {
  const { data, setData, put, processing, errors } = useForm({
    fullName: user.fullName,
    email: user.email,
    password: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    put(`/user/profile/${user.id}`) // you can define this route in AdonisJS
  }

  return (
    <DashboardLayout>
    <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Update Profile</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => setData('fullName', e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-indigo-300"
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-indigo-300"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Password (optional update) */}
        <div>
          <label className="block text-sm font-medium mb-1">New Password</label>
          <input
            type="password"
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-indigo-300"
            placeholder="Leave blank to keep old password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={processing}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {processing ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
    </DashboardLayout>
  )
}
