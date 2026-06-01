"use client"

import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("username", username)
    formData.append("password", password)

    const response = await axios.post(
      "http://127.0.0.1:8000/login",
      formData
    )

    localStorage.removeItem("token")
    localStorage.setItem("token", response.data.access_token)

    router.push("/")
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow w-96">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">LegacySafe Login</h1>

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-blue-700 text-white p-3 rounded">
          Login
        </button>
      </form>
    </main>
  )
}
