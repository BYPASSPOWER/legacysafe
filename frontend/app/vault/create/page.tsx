"use client"

import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import AuthGuard from "../../components/AuthGuard"

export default function CreateVaultPage() {
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [secretValue, setSecretValue] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const token = localStorage.getItem("token")

if (!token) {
  alert("Please login first")
  router.push("/login")
  return
}

    await axios.post(
      "http://127.0.0.1:8000/vault",
      {
        title,
        category,
        description,
        secret_value: secretValue
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    router.push("/vault")
  }

  return (
 <AuthGuard>
    <main className="max-w-2xl mx-auto p-8">
      <div className="bg-white rounded-2xl shadow p-8">

        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Create Vault Item
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full border p-3 rounded"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <textarea
            className="w-full border p-3 rounded"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded"
            placeholder="Secret Value"
            value={secretValue}
            onChange={(e) => setSecretValue(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-700 text-white px-6 py-3 rounded"
          >
            Save Vault Item
          </button>

        </form>

      </div>
    </main>
   </AuthGuard>

  )
}
