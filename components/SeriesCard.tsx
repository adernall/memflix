import Link from 'next/link'
import { Series } from '@/lib/types'

export default function SeriesCard({ series }: { series: Series }) {
  return (
    <Link href={`/series/${series.id}`}>
      <div className="card-hover relative rounded overflow-hidden cursor-pointer group flex-shrink-0 w-48">
        <div className="aspect-[2/3] bg-gray-800 relative">
          {series.cover_url ? (
            <img
              src={series.cover_url}
              alt={series.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
              <span className="text-4xl">🎬</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <p className="text-xs text-gray-300 line-clamp-2">{series.description}</p>
          </div>
        </div>
        <div className="p-2 bg-[#141414]">
          <p className="text-sm font-semibold truncate">{series.title}</p>
          <p className="text-xs text-gray-400 truncate">by {series.created_by}</p>
        </div>
      </div>
    </Link>
  )
}