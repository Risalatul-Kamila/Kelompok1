import { useState } from "react";
import { X } from "lucide-react";

type GalleryCategory = "semua" | "kegiatan" | "pondok" | "fasilitas";

type GalleryItem = {
  id: number;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  date: string;
};

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("semua");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Kegiatan Belajar di Kelas",
      category: "kegiatan",
      imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=800&fit=crop",
      date: "3 Mei 2026"
    },
    {
      id: 2,
      title: "Pembelajaran Inovatif",
      category: "kegiatan",
      imageUrl: "https://images.unsplash.com/photo-1503676382389-4809596d5290?w=800&h=800&fit=crop",
      date: "20 April 2026"
    },
    {
      id: 3,
      title: "Gedung SDIT Alam",
      category: "fasilitas",
      imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=800&fit=crop",
      date: "15 April 2026"
    },
    {
      id: 4,
      title: "Arsitektur Islami",
      category: "fasilitas",
      imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=800&fit=crop",
      date: "10 April 2026"
    },
    {
      id: 5,
      title: "Kegiatan Tahfidz",
      category: "pondok",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=800&fit=crop",
      date: "5 April 2026"
    },
    {
      id: 6,
      title: "Asrama Santri",
      category: "pondok",
      imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=800&fit=crop",
      date: "1 April 2026"
    },
    {
      id: 7,
      title: "Upacara Bendera",
      category: "kegiatan",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=800&fit=crop",
      date: "28 Maret 2026"
    },
    {
      id: 8,
      title: "Ruang Kelas Modern",
      category: "fasilitas",
      imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=800&fit=crop",
      date: "25 Maret 2026"
    }
  ];

  const categories = [
    { value: "semua", label: "Semua" },
    { value: "kegiatan", label: "Kegiatan" },
    { value: "pondok", label: "Pondok" },
    { value: "fasilitas", label: "Fasilitas" }
  ];

  const filteredItems = selectedCategory === "semua"
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl mb-3 text-gray-900 font-bold">
            Galeri Foto
          </h1>
          <p className="text-gray-600">
            Dokumentasi kegiatan dan prestasi sekolah
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="flex border-b border-gray-200">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value as GalleryCategory)}
                className={`flex-1 px-6 py-4 font-medium transition-colors border-b-2 ${
                  selectedCategory === category.value
                    ? "border-green-600 text-green-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold mb-1 text-gray-900">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">Tidak ada foto dalam kategori ini.</p>
          </div>
        )}

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-4xl w-full">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                className="w-full h-auto rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="mt-4 text-center">
                <h2 className="text-2xl text-white mb-2">{selectedImage.title}</h2>
                <p className="text-gray-300">{selectedImage.date}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
