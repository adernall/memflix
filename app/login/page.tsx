'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password — change this to whatever you want
    if (password === 'memflix2024') {
      localStorage.setItem('memflix_auth', 'true')
      router.push('/')
    } else {
      setError('Wrong password')
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center relative">
      <div className="absolute inset-0 opacity-20"
        style={{ background: 'radial-gradient(ellipse at center, #e50914 0%, transparent 70%)' }} />
      <div className="relative z-10 w-full max-w-sm p-8 bg-black/80 rounded-2xl border border-gray-800 backdrop-blur">
        <h1 className="text-[#e50914] font-black text-4xl tracking-wider mb-2 text-center">MEMFLIX</h1>
        <p className="text-gray-400 text-center text-sm mb-8">Your memories. Your series.</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#e50914] transition-colors"
              placeholder="Enter password"
            />
          </div>
          {error && <p className="text-[#e50914] text-sm">{error}</p>}
          <button type="submit"
            className="w-full bg-[#e50914] hover:bg-[#b00710] text-white font-bold py-3 rounded transition-colors text-lg">
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}