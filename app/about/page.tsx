import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'

export const revalidate = 60

export default async function AboutPage() {
  const { data: about } = await supabase.from('about').select('*').single()

  return (
    <main className="bg-[#0a0a0a] min-h-screen pt-24 px-8 pb-16">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-black mb-8">About <span className="text-[#e50914]">Memflix</span></h1>
        <div className="bg-[#111] border border-gray-800 rounded-xl p-8">
          <p className="text-gray-300 leading-relaxed text-lg whitespace-pre-wrap">
            {about?.content || 'Welcome to Memflix.'}
          </p>
        </div>
        <p className="text-gray-600 text-sm mt-6 text-center">Update the about section from your Supabase dashboard → about table.</p>
      </div>
    </main>
  )
}