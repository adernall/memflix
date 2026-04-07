import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import EpisodeRow from '@/components/EpisodeRow'
import ExtrasGallery from '@/components/ExtrasGallery'
import { notFound } from 'next/navigation'

export const revalidate = 60

export default async function SeriesPage({ params }: { params: { id: string } }) {
  const { data: series } = await supabase.from('series').select('*').eq('id', params.id).single()
  if (!series) notFound()

  const { data: episodes } = await supabase.from('episodes').select('*').eq('series_id', params.id).order('episode_number')
  const { data: extras } = await supabase.from('extras').select('*').eq('series_id', params.id)

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      {/* Hero */}
      <div className="relative h-[50vh] flex items-end pb-8 px-8">
        {series.cover_url ? (
          <>
            <img src={series.cover_url} alt={series.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0a0a0a 0%, rgba(10,10,10,0.6) 50%, transparent 100%)' }} />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />
        )}
        <div className="relative z-10">
          <h1 className="text-5xl font-black mb-2">{series.title}</h1>
          <p className="text-gray-300 mb-1 max-w-xl">{series.description}</p>
          <p className="text-gray-500 text-sm">Created by {series.created_by}</p>
        </div>
      </div>

      <div className="px-8 pb-16 max-w-5xl">
        {/* Episodes */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 border-b border-gray-800 pb-2">Episodes</h2>
          {episodes && episodes.length > 0 ? (
            <EpisodeRow episodes={episodes} />
          ) : (
            <p className="text-gray-500">No episodes yet.</p>
          )}
        </section>

        {/* Extras */}
        {extras && extras.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6 border-b border-gray-800 pb-2">Extras</h2>
            <ExtrasGallery extras={extras} />
          </section>
        )}
      </div>
    </main>
  )
}