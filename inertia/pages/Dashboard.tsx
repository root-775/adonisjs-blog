import React from "react"
import DashboardLayout from "~/pages/layout/dashboardlayout"

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">Welcome to Dashboard</h1>
      <p className="mt-2 text-gray-600">This is your overview page.</p>
    </DashboardLayout>
  )
}
