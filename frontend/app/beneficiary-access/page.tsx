"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import AuthGuard from "../components/AuthGuard"

type AccessItem = {
  id: number
  beneficiary_id: number
  vault_item_id: number | null
  document_id: number | null
}

type Beneficiary = {
  id: number
  full_name: string
}

type VaultItem = {
  id: number
  title: string
}

type DocumentItem = {
  id: number
  filename: string
}

export default function BeneficiaryAccessPage() {
  const [accessItems, setAccessItems] = useState<AccessItem[]>([])
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([])
  const [vaultItems, setVaultItems] = useState<VaultItem[]>([])
  const [documents, setDocuments] = useState<DocumentItem[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token")

      const headers = {
        Authorization: `Bearer ${token}`,
      }

      const accessRes = await axios.get(
        "http://127.0.0.1:8000/beneficiary-access",
        { headers }
      )

      const beneficiariesRes = await axios.get(
        "http://127.0.0.1:8000/beneficiaries",
        { headers }
      )

      const vaultRes = await axios.get(
        "http://127.0.0.1:8000/vault",
        { headers }
      )

      const documentsRes = await axios.get(
        "http://127.0.0.1:8000/documents",
        { headers }
      )

      setAccessItems(accessRes.data)
      setBeneficiaries(beneficiariesRes.data)
      setVaultItems(vaultRes.data)
      setDocuments(documentsRes.data)
    }

    fetchData()
  }, [])

  const getBeneficiaryName = (id: number) => {
    return beneficiaries.find((b) => b.id === id)?.full_name || `ID ${id}`
  }

  const getVaultTitle = (id: number | null) => {
    if (!id) return "None"
    return vaultItems.find((v) => v.id === id)?.title || `ID ${id}`
  }

  const getDocumentName = (id: number | null) => {
    if (!id) return "None"
    return documents.find((d) => d.id === id)?.filename || `ID ${id}`
  }

  return (
    <AuthGuard>
      <main className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            Beneficiary Access
          </h1>

          <div className="grid gap-4">
            {accessItems.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow">
                <p>
                  <strong>Beneficiary:</strong>{" "}
                  {getBeneficiaryName(item.beneficiary_id)}
                </p>

                <p>
                  <strong>Vault Item:</strong>{" "}
                  {getVaultTitle(item.vault_item_id)}
                </p>

                <p>
                  <strong>Document:</strong>{" "}
                  {getDocumentName(item.document_id)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </AuthGuard>
  )
}
