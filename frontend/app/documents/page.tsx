"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import AuthGuard from "../components/AuthGuard"

type DocumentItem = {
  id: number
  filename: string
  file_path: string
  owner_email: string
}

export default function DocumentsPage() {

  const [documents, setDocuments] = useState<DocumentItem[]>([])

  useEffect(() => {

    const fetchDocuments = async () => {

      const token = localStorage.getItem("token")

      const response = await axios.get(
        "http://127.0.0.1:8000/documents",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setDocuments(response.data)
    }

    fetchDocuments()

  }, [])

  return (
   <AuthGuard>
     <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          My Documents
        </h1>

        <div className="grid gap-4">

          {documents.map((doc) => (

            <div
              key={doc.id}
              className="bg-white p-6 rounded-2xl shadow"
            >

              <h2 className="text-xl font-bold">
                {doc.filename}
              </h2>

              <a
                href={doc.file_path}
                target="_blank"
                className="text-blue-600 underline mt-2 inline-block"
              >
                Open Document
              </a>

            </div>

          ))}

        </div>

      </div>

    </main>
  </AuthGuard>
  )
}
