"use client"
import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import AuthGuard from "../../components/AuthGuard"

export default function CreateBeneficiaryPage() {
  const router = useRouter()

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [relationship, setRelationship] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const token = localStorage.getItem("token")

    if (!token) {
      alert("Please login first")
      router.push("/login")
      return
    }

    await axios.post(
      "http://127.0.0.1:8000/beneficiaries",
      {
        full_name: fullName,
        email,
        relationship
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    router.push("/beneficiaries")
  }

  return (
 <AuthGuard>
    <main className="max-w-2xl mx-auto p-8">
      <div className="bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Add Beneficiary
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border p-3 rounded"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded"
            placeholder="Relationship"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-700 text-white px-6 py-3 rounded"
          >
            Add Beneficiary
          </button>
        </form>
      </div>
    </main>
 </AuthGuard>
  )
}
