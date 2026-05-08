import { Outlet } from "react-router";
import { Navigation } from "./Navigation";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-green-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Yayasan Darul Furqan Pariaman</h3>
              <p className="text-green-100 text-sm">
                Mendidik generasi Qurani yang berakhlak mulia, cerdas, dan berprestasi.
              </p>
              <p className="text-green-100 text-sm mt-2">Berdiri sejak 2018</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <p className="text-green-100 text-sm">Email: info@darulfurqanpariaman.sch.id</p>
              <p className="text-green-100 text-sm">Telepon: (0751) 123-4567</p>
              <p className="text-green-100 text-sm">WhatsApp: 0812-3456-7890</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Lokasi</h3>
              <p className="text-green-100 text-sm">
                Kota Pariaman<br />
                Sumatera Barat, Indonesia
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-green-700 text-center text-green-100 text-sm">
            <p>© 2026 Yayasan Darul Furqan Pariaman. All rights reserved.</p>
            <p className="mt-2 text-green-200">Developed by Kelompok 1</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
