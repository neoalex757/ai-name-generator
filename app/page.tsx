import Navbar from '@/components/navbar'
import NameGenerator from '@/components/name-generator'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="py-8">
        <NameGenerator />
      </main>
    </div>
  )
}
