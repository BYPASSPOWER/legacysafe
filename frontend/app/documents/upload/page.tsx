"use client"
import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import AuthGuard from "../../components/AuthGuard"

export default function UploadDocumentPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()

    const token = localStorage.getItem("token")

    if (!token) {
      alert("Please login first")
      router.push("/login")
      return
    }

    if (!file) {
      alert("Please select a file")
      return
    }

    const formData = new FormData()
    formData.append("file", file)

    await axios.post(
      "http://127.0.0.1:8000/upload-document",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      }
    )

    router.push("/documents")
  }

  return (
  <AuthGuard>
    <main className="max-w-2xl mx-auto p-8">
      <div className="bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Upload Document
        </h1>

        <form onSubmit={handleUpload} className="space-y-4">
          <input
            type="file"
            className="w-full border p-3 rounded"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          <button
            type="submit"
            className="bg-blue-700 text-white px-6 py-3 rounded"
          >
            Upload Document
          </button>
        </form>
      </div>
    </main>
  </AuthGuard>
  )
}
