import Catalog from "./components/Catalog"

export default function Page() {
  return (
    <main className="min-h-screen bg-blue-50 p-8">
      <h1 className="text-3xl font-semibold text-blue-700 mb-4">
        Mizu No Kokyū Store
      </h1>
      <p className="text-gray-600 mb-6">
        Find your favorite anime merch inspired by the power of water 🌊
      </p>
      <Catalog />
    </main>
  )
}
