"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import AuthGuard from "../components/AuthGuard"

type VaultItem = {
  id: number
  title: string
  category: string
  description: string
  secret_value: string
  owner_email: string
}

export default function VaultPage() {
  const [items, setItems] = useState<VaultItem[]>([])

  useEffect(() => {
    const fetchVault = async () => {
      const token = localStorage.getItem("token")

      const response = await axios.get(
        "http://127.0.0.1:8000/vault",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setItems(response.data)
    }

    fetchVault()
  }, [])

  return (
   <AuthGuard>
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          My Vault Items
        </h1>

        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="text-gray-600">Category: {item.category}</p>
              <p className="text-gray-600">Description: {item.description}</p>
              <p className="mt-3 font-semibold">
                Secret: {item.secret_value}
              </p>
            </div>
          ))}
        </div>

      </div>
    </main>
  </AuthGuard>
  )
}
