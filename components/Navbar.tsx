'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-4 flex items-center justify-between"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)' }}>
      <Link href="/" className="text-[#e50914] font-black text-3xl tracking-wider select-none">
        MEMFLIX
      </Link>
      <div className="flex items-center gap-8 text-sm font-medium">
        <Link href="/" className={`hover:text-gray-300 transition-colors ${pathname === '/' ? 'text-white' : 'text-gray-400'}`}>
          Home
        </Link>
        <Link href="/about" className={`hover:text-gray-300 transition-colors ${pathname === '/about' ? 'text-white' : 'text-gray-400'}`}>
          About
        </Link>
        <Link href="/admin" className="bg-[#e50914] hover:bg-[#b00710] text-white px-4 py-1.5 rounded text-sm font-bold transition-colors">
          Admin
        </Link>
      </div>
    </nav>
  )
}