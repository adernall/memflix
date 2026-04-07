import Navbar from '@/components/Navbar'
import AdminForm from '@/components/AdminForm'
import { supabase } from '@/lib/supabase'

export default async function AdminPage() {
  const { data: series } = await supabase.from('series').select('id, title').order('created_at', { ascending: false })

  return (
    <main className="bg-[#0a0a0a] min-h-screen pt-24 px-8 pb-16">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black mb-2">Admin Panel</h1>
        <p className="text-gray-400 mb-8">Manage your Memflix content</p>

        <AdminForm />

        {series && series.length > 0 && (
          <div className="mt-8 bg-[#111] border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-bold mb-4">Existing Series (copy the ID for episodes/extras)</h2>
            <div className="space-y-2">
              {series.map(s => (
                <div key={s.id} className="flex items-center gap-3 bg-[#1a1a1a] rounded p-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{s.title}</p>
                    <p className="text-gray-500 text-xs font-mono truncate">{s.id}</p>
                  </div>
                  <button
                    onClick={() => {}} // handled client-side via copy
                    className="text-xs bg-[#e50914] px-3 py-1 rounded hover:bg-[#b00710] transition-colors"
                    data-copy={s.id}
                  >
                    Copy ID
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}