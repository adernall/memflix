'use client'
import { useState } from 'react'
import { Episode } from '@/lib/types'

function getEmbedUrl(url: string): string {
  if (url.includes('embed')) return url
  const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1]
  return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : url
}

function getThumbnail(url: string, custom?: string): string {
  if (custom) return custom
  const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1]
  return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : ''
}

export default function VideoPlayer({ episode }: { episode: Episode }) {
  const [playing, setPlaying] = useState(false)
  const thumb = getThumbnail(episode.youtube_url, episode.thumbnail_url)
  const embedUrl = getEmbedUrl(episode.youtube_url)

  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
      {!playing ? (
        <div className="relative w-full h-full cursor-pointer group" onClick={() => setPlaying(true)}>
          {thumb && (
            <img src={thumb} alt={episode.title} className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <div className="w-0 h-0 border-t-[14px] border-t-transparent border-l-[24px] border-l-black border-b-[14px] border-b-transparent ml-2" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4">
            <p className="text-white font-bold text-xl drop-shadow">{episode.title}</p>
            <p className="text-gray-300 text-sm drop-shadow">{episode.description}</p>
          </div>
        </div>
      ) : (
        <iframe
          src={embedUrl}
          className="w-full h-full"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      )}
    </div>
  )
}