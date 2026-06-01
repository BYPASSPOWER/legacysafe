"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import AuthGuard from "../../components/AuthGuard"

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

export default function CreateBeneficiaryAccessPage() {
  const router = useRouter()

  const [beneficiaryId, setBeneficiaryId] = useState("")
  const [vaultItemId, setVaultItemId] = useState("")
  const [documentId, setDocumentId] = useState("")

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([])
  const [vaultItems, setVaultItems] = useState<VaultItem[]>([])
  const [documents, setDocuments] = useState<DocumentItem[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token")

      if (!token) {
        router.push("/login")
        return
      }

      const headers = {
        Authorization: `Bearer ${token}`
      }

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

      setBeneficiaries(beneficiariesRes.data)
      setVaultItems(vaultRes.data)
      setDocuments(documentsRes.data)
    }

    fetchData()
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const token = localStorage.getItem("token")

    if (!token) {
      alert("Please login first")
      router.push("/login")
      return
    }

    await axios.post(
      "http://127.0.0.1:8000/beneficiary-access",
      {
        beneficiary_id: Number(beneficiaryId),
        vault_item_id: vaultItemId ? Number(vaultItemId) : null,
        document_id: documentId ? Number(documentId) : null
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    router.push("/beneficiary-access")
  }

  return (
 <AuthGuard>
    <main className="max-w-2xl mx-auto p-8">
      <div className="bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Assign Beneficiary Access
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            className="w-full border p-3 rounded"
            value={beneficiaryId}
            onChange={(e) => setBeneficiaryId(e.target.value)}
            required
          >
            <option value="">Select Beneficiary</option>
            {beneficiaries.map((person) => (
              <option key={person.id} value={person.id}>
                {person.full_name}
              </option>
            ))}
          </select>

          <select
            className="w-full border p-3 rounded"
            value={vaultItemId}
            onChange={(e) => setVaultItemId(e.target.value)}
          >
            <option value="">Select Vault Item optional</option>
            {vaultItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          <select
            className="w-full border p-3 rounded"
            value={documentId}
            onChange={(e) => setDocumentId(e.target.value)}
          >
            <option value="">Select Document optional</option>
            {documents.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.filename}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="bg-blue-700 text-white px-6 py-3 rounded"
          >
            Assign Access
          </button>
        </form>
      </div>
    </main>
 </AuthGuard>
  )
}
