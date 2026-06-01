"use client"

import Link from "next/link"

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-blue-800 text-white p-6 fixed left-0 top-0">
      <h1 className="text-2xl font-bold mb-10">
        LegacySafe
      </h1>

      <nav className="flex flex-col gap-4">
        <Link href="/">Dashboard</Link>
        <Link href="/vault">Vault</Link>
        <Link href="/vault/create">Add Vault Item</Link>
        <Link href="/documents">Documents</Link>
        <Link href="/documents/upload">Upload Document</Link>
        <Link href="/beneficiaries">Beneficiaries</Link>
        <Link href="/beneficiaries/create">Add Beneficiary</Link>
        <Link href="/beneficiary-access">Access</Link>
        <Link href="/beneficiary-access/create">Assign Access</Link>

        <button
          onClick={() => {
            localStorage.removeItem("token")
            window.location.href = "/login"
          }}
          className="text-left mt-10 bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>
      </nav>
    </aside>
  )
}
