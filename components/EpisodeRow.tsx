'use client'
import { useState } from 'react'
import { Episode } from '@/lib/types'
import VideoPlayer from './VideoPlayer'

function getThumbnail(url: string, custom?: string): string {
  if (custom) return custom
  const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1]
  return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : ''
}

export default function EpisodeRow({ episodes }: { episodes: Episode[] }) {
  const [selected, setSelected] = useState<Episode | null>(null)

  return (
    <div>
      {selected && (
        <div className="mb-6">
          <VideoPlayer episode={selected} />
        </div>
      )}
      <div className="space-y-3">
        {episodes.map((ep) => {
          const thumb = getThumbnail(ep.youtube_url, ep.thumbnail_url)
          return (
            <div
              key={ep.id}
              onClick={() => setSelected(ep)}
              className={`flex gap-4 p-3 rounded-lg cursor-pointer hover:bg-white/5 transition-colors group ${selected?.id === ep.id ? 'bg-white/10' : ''}`}
            >
              <div className="relative flex-shrink-0 w-40 aspect-video bg-gray-800 rounded overflow-hidden">
                {thumb && <img src={thumb} alt={ep.title} className="w-full h-full object-cover" />}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[12px] border-l-black border-b-[7px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-sm">{ep.episode_number}. {ep.title}</p>
                </div>
                <p className="text-gray-400 text-xs mt-1 line-clamp-2">{ep.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}