"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import AuthGuard from "../components/AuthGuard"

type Beneficiary = {
  id: number
  full_name: string
  email: string
  relationship: string
}

export default function BeneficiariesPage() {

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([])

  useEffect(() => {

    const fetchBeneficiaries = async () => {

      const token = localStorage.getItem("token")

      const response = await axios.get(
        "http://127.0.0.1:8000/beneficiaries",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setBeneficiaries(response.data)
    }

    fetchBeneficiaries()

  }, [])

  return (
 <AuthGuard>
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Beneficiaries
        </h1>

        <div className="grid gap-4">

          {beneficiaries.map((person) => (

            <div
              key={person.id}
              className="bg-white p-6 rounded-2xl shadow"
            >

              <h2 className="text-xl font-bold">
                {person.full_name}
              </h2>

              <p className="text-gray-600">
                {person.email}
              </p>

              <p className="text-gray-600">
                Relationship: {person.relationship}
              </p>

            </div>

          ))}

        </div>

      </div>

    </main>
 </AuthGuard>
  )
}
