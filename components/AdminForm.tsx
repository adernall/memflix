'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AdminForm() {
  const [tab, setTab] = useState<'series' | 'episode' | 'extra'>('series')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const [seriesData, setSeriesData] = useState({ title: '', description: '', cover_url: '', created_by: '' })
  const [episodeData, setEpisodeData] = useState({ series_id: '', title: '', description: '', youtube_url: '', thumbnail_url: '', episode_number: 1 })
  const [extraData, setExtraData] = useState({ series_id: '', image_url: '', caption: '' })

  const submit = async () => {
    setLoading(true)
    setMessage('')
    try {
      if (tab === 'series') {
        const { error } = await supabase.from('series').insert([seriesData])
        if (error) throw error
        setMessage('✅ Series created!')
        setSeriesData({ title: '', description: '', cover_url: '', created_by: '' })
      } else if (tab === 'episode') {
        const { error } = await supabase.from('episodes').insert([episodeData])
        if (error) throw error
        setMessage('✅ Episode added!')
        setEpisodeData({ series_id: '', title: '', description: '', youtube_url: '', thumbnail_url: '', episode_number: 1 })
      } else {
        const { error } = await supabase.from('extras').insert([extraData])
        if (error) throw error
        setMessage('✅ Extra added!')
        setExtraData({ series_id: '', image_url: '', caption: '' })
      }
    } catch (e: any) {
      setMessage('❌ Error: ' + e.message)
    }
    setLoading(false)
  }

  const inputClass = "w-full bg-[#1a1a1a] border border-gray-700 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-[#e50914] transition-colors"
  const labelClass = "block text-gray-400 text-xs mb-1 uppercase tracking-wide"

  return (
    <div className="bg-[#111] border border-gray-800 rounded-xl p-6">
      <div className="flex gap-2 mb-6">
        {(['series', 'episode', 'extra'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded text-sm font-semibold capitalize transition-colors ${tab === t ? 'bg-[#e50914] text-white' : 'bg-[#222] text-gray-400 hover:bg-[#333]'}`}>
            {t === 'series' ? '+ New Series' : t === 'episode' ? '+ Add Episode' : '+ Add Extra'}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {tab === 'series' && (
          <>
            <div><label className={labelClass}>Series Title *</label><input className={inputClass} value={seriesData.title} onChange={e => setSeriesData({...seriesData, title: e.target.value})} placeholder="e.g. Trip to Manali 2024" /></div>
            <div><label className={labelClass}>Description</label><textarea className={inputClass + ' resize-none'} rows={3} value={seriesData.description} onChange={e => setSeriesData({...seriesData, description: e.target.value})} placeholder="What is this series about?" /></div>
            <div><label className={labelClass}>Cover Image URL</label><input className={inputClass} value={seriesData.cover_url} onChange={e => setSeriesData({...seriesData, cover_url: e.target.value})} placeholder="https://..." /></div>
            <div><label className={labelClass}>Created By</label><input className={inputClass} value={seriesData.created_by} onChange={e => setSeriesData({...seriesData, created_by: e.target.value})} placeholder="Your name" /></div>
          </>
        )}

        {tab === 'episode' && (
          <>
            <div><label className={labelClass}>Series ID *</label><input className={inputClass} value={episodeData.series_id} onChange={e => setEpisodeData({...episodeData, series_id: e.target.value})} placeholder="Paste series UUID from Supabase" /></div>
            <div><label className={labelClass}>Episode Number</label><input className={inputClass} type="number" value={episodeData.episode_number} onChange={e => setEpisodeData({...episodeData, episode_number: parseInt(e.target.value)})} /></div>
            <div><label className={labelClass}>Episode Title *</label><input className={inputClass} value={episodeData.title} onChange={e => setEpisodeData({...episodeData, title: e.target.value})} placeholder="e.g. Day 1 - Arrival" /></div>
            <div><label className={labelClass}>Description</label><input className={inputClass} value={episodeData.description} onChange={e => setEpisodeData({...episodeData, description: e.target.value})} placeholder="Short description" /></div>
            <div><label className={labelClass}>YouTube URL *</label><input className={inputClass} value={episodeData.youtube_url} onChange={e => setEpisodeData({...episodeData, youtube_url: e.target.value})} placeholder="https://youtube.com/watch?v=..." /></div>
            <div><label className={labelClass}>Custom Thumbnail URL (optional)</label><input className={inputClass} value={episodeData.thumbnail_url} onChange={e => setEpisodeData({...episodeData, thumbnail_url: e.target.value})} placeholder="Leave empty to auto-fetch from YouTube" /></div>
          </>
        )}

        {tab === 'extra' && (
          <>
            <div><label className={labelClass}>Series ID *</label><input className={inputClass} value={extraData.series_id} onChange={e => setExtraData({...extraData, series_id: e.target.value})} placeholder="Paste series UUID from Supabase" /></div>
            <div><label className={labelClass}>Image URL *</label><input className={inputClass} value={extraData.image_url} onChange={e => setExtraData({...extraData, image_url: e.target.value})} placeholder="https://..." /></div>
            <div><label className={labelClass}>Caption</label><input className={inputClass} value={extraData.caption} onChange={e => setExtraData({...extraData, caption: e.target.value})} placeholder="Optional caption" /></div>
          </>
        )}

        <button onClick={submit} disabled={loading}
          className="w-full bg-[#e50914] hover:bg-[#b00710] disabled:opacity-50 text-white font-bold py-3 rounded transition-colors">
          {loading ? 'Saving...' : 'Save'}
        </button>

        {message && <p className="text-sm text-center mt-2">{message}</p>}
      </div>
    </div>
  )
}