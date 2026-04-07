import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import HeroBanner from '@/components/HeroBanner'
import SeriesCard from '@/components/SeriesCard'

export const revalidate = 60

export default async function HomePage() {
  const { data: series } = await supabase.from('series').select('*').order('created_at', { ascending: false })
  const featured = series?.[0] || null

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <HeroBanner series={featured} />
      <div className="px-8 pb-16 -mt-8 relative z-10">
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 text-white">All Series</h2>
          {series && series.length > 0 ? (
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
              {series.map(s => <SeriesCard key={s.id} series={s} />)}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-600">
              <p className="text-4xl mb-4">🎬</p>
              <p className="text-lg">No series yet. Create one in Admin!</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}