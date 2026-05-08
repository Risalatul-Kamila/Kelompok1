import { Link } from "react-router";
import { Home } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-9xl text-green-600 mb-4">404</h1>
        <h2 className="text-3xl mb-4 text-gray-900">Halaman Tidak Ditemukan</h2>
        <p className="text-lg text-gray-600 mb-8">
          Maaf, halaman yang Anda cari tidak tersedia.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Home className="w-5 h-5" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
