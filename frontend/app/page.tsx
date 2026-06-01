"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import AuthGuard from "./components/AuthGuard"

export default function Home() {

  const [dashboard, setDashboard] = useState({
    total_vault_items: 0,
    total_documents: 0,
    total_beneficiaries: 0,
    total_access_records: 0,
  })

  useEffect(() => {

    const fetchDashboard = async () => {

      try {

        const token = localStorage.getItem("token")

        const response = await axios.get(
          "http://127.0.0.1:8000/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setDashboard(response.data)

      } catch (error) {
        console.error(error)
      }
    }

    fetchDashboard()

  }, [])

  return (
   <AuthGuard>
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-2xl shadow-md p-8">
          <h1 className="text-4xl font-bold text-blue-700">
            LegacySafe
          </h1>

          <p className="text-gray-600 mt-2">
            Secure Digital Estate & Legacy Management Platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold">
              Vault Items
            </h2>

            <p className="text-3xl font-bold text-blue-600 mt-4">
              {dashboard.total_vault_items}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold">
              Documents
            </h2>

            <p className="text-3xl font-bold text-green-600 mt-4">
              {dashboard.total_documents}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold">
              Beneficiaries
            </h2>

            <p className="text-3xl font-bold text-purple-600 mt-4">
              {dashboard.total_beneficiaries}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold">
              Access Records
            </h2>

            <p className="text-3xl font-bold text-red-600 mt-4">
              {dashboard.total_access_records}
            </p>
          </div>

        </div>

      </div>

    </main>
  </AuthGuard>
  )
}

