'use client'
import { useState } from 'react'
import { Extra } from '@/lib/types'

export default function ExtrasGallery({ extras }: { extras: Extra[] }) {
  const [lightbox, setLightbox] = useState<Extra | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {extras.map((extra) => (
          <div
            key={extra.id}
            className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg bg-gray-800"
            onClick={() => setLightbox(extra)}
          >
            <img src={extra.image_url} alt={extra.caption || ''} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            {extra.caption && (
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                <p className="text-white text-xs">{extra.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative max-w-4xl max-h-[90vh]">
            <img src={lightbox.image_url} alt={lightbox.caption || ''} className="max-w-full max-h-[85vh] object-contain rounded-lg" />
            {lightbox.caption && (
              <p className="text-center text-gray-300 mt-3 text-sm">{lightbox.caption}</p>
            )}
            <button className="absolute -top-10 right-0 text-white text-2xl hover:text-gray-300" onClick={() => setLightbox(null)}>✕</button>
          </div>
        </div>
      )}
    </>
  )
}