import Link from 'next/link'
import { Series } from '@/lib/types'

export default function HeroBanner({ series }: { series: Series | null }) {
  if (!series) return null

  return (
    <div className="relative h-[80vh] flex items-end pb-24 px-12">
      {series.cover_url && (
        <>
          <img
            src={series.cover_url}
            alt={series.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%), linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)' }}
          />
        </>
      )}
      {!series.cover_url && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />
      )}
      <div className="relative z-10 max-w-lg">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[#e50914] font-bold text-sm tracking-widest uppercase">Featured Series</span>
        </div>
        <h1 className="text-6xl font-black mb-4 leading-none drop-shadow-lg">{series.title}</h1>
        <p className="text-gray-300 text-lg mb-6 leading-relaxed">{series.description}</p>
        <div className="flex gap-3">
          <Link href={`/series/${series.id}`}
            className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold text-lg hover:bg-gray-200 transition-colors">
            ▶ Watch
          </Link>
          <Link href={`/series/${series.id}`}
            className="flex items-center gap-2 bg-gray-500/60 text-white px-8 py-3 rounded font-bold text-lg hover:bg-gray-500/80 transition-colors backdrop-blur-sm">
            ℹ More Info
          </Link>
        </div>
        <p className="text-gray-400 text-sm mt-4">Created by {series.created_by}</p>
      </div>
    </div>
  )
}