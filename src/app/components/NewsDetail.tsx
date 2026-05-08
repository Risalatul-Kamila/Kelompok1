import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router";

const newsData = [
  {
    id: "1",
    title: "Pembukaan PPDB Tahun Ajaran 2026/2027",
    date: "1 Mei 2026",
    excerpt: "Yayasan Darul Furqan Pariaman membuka pendaftaran peserta didik baru untuk PAUD, SDIT, SDIT Alam, dan Pondok Pesantren. Daftar sekarang!",
    content: `Yayasan Darul Furqan Pariaman dengan bangga mengumumkan pembukaan Penerimaan Peserta Didik Baru (PPDB) untuk tahun ajaran 2026/2027.

Pendaftaran dibuka untuk semua jenjang pendidikan yang kami sediakan:

1. PAUD (Pendidikan Anak Usia Dini)
   - Usia 3-5 tahun
   - Program pembelajaran berbasis bermain
   - Pengembangan karakter dan akhlak sejak dini

2. SDIT (Sekolah Dasar Islam Terpadu)
   - Kelas 1-6
   - Kurikulum nasional terintegrasi dengan pendidikan Islam
   - Program tahfidz Al-Quran

3. SDIT Alam
   - Pembelajaran berbasis alam
   - Metode experiential learning
   - Fasilitas outdoor yang lengkap

4. Pondok Pesantren
   - Sistem asrama
   - Program tahfidz intensif
   - Pendidikan agama yang mendalam

Pendaftaran dapat dilakukan secara online melalui website resmi kami mulai tanggal 1 Mei 2026. Untuk informasi lebih lanjut, silakan hubungi kantor yayasan atau kunjungi halaman PPDB di website kami.`,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=600&fit=crop"
  },
  {
    id: "2",
    title: "Peresmian Bangunan SDIT Alam",
    date: "20 April 2026",
    excerpt: "Alhamdulillah, pembangunan gedung SDIT Alam telah selesai dan siap digunakan untuk kegiatan belajar mengajar.",
    content: `Alhamdulillah, dengan rahmat Allah SWT, Yayasan Darul Furqan Pariaman telah menyelesaikan pembangunan gedung SDIT Alam yang baru. Gedung ini dirancang khusus untuk mendukung metode pembelajaran berbasis alam yang menjadi keunggulan SDIT Alam kami.

Fasilitas yang tersedia:
- Ruang kelas terbuka dengan konsep eco-friendly
- Area outdoor learning yang luas
- Kebun pembelajaran
- Perpustakaan alam
- Lab sains terpadu

Peresmian gedung dilaksanakan pada tanggal 20 April 2026 dengan dihadiri oleh pengurus yayasan, para guru, orang tua siswa, dan tokoh masyarakat setempat.

Dengan fasilitas baru ini, kami berkomitmen untuk terus meningkatkan kualitas pendidikan yang berbasis alam dan Islami bagi putra-putri Indonesia.`,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=600&fit=crop"
  },
  {
    id: "3",
    title: "Peningkatan Fasilitas Asrama Santri",
    date: "15 April 2026",
    excerpt: "Penambahan kamar asrama dan fasilitas pendukung untuk kenyamanan para santri dalam menuntut ilmu.",
    content: `Dalam rangka meningkatkan kenyamanan dan kualitas pembelajaran santri, Yayasan Darul Furqan Pariaman telah melakukan renovasi dan penambahan fasilitas asrama santri.

Peningkatan yang dilakukan:
- Penambahan 20 kamar asrama baru
- Renovasi kamar mandi dan toilet
- Pemasangan AC di setiap kamar
- Perpustakaan asrama yang lebih luas
- Ruang belajar bersama yang nyaman
- Kantin asrama dengan menu sehat

Fasilitas asrama yang memadai sangat penting untuk mendukung kegiatan pembelajaran dan pembinaan karakter santri. Kami berharap dengan fasilitas yang lebih baik, para santri dapat lebih fokus dalam menuntut ilmu dan menghafal Al-Quran.

Renovasi ini merupakan bagian dari komitmen kami untuk terus memberikan pelayanan pendidikan terbaik bagi generasi Qurani yang berakhlak mulia.`,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop"
  }
];

export function NewsDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const news = newsData.find(n => n.id === id);

  if (!news) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Berita tidak ditemukan</h1>
          <button
            onClick={() => navigate("/")}
            className="text-green-600 hover:text-green-800 font-semibold"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Beranda
        </button>

        <article className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            <div className="text-sm text-gray-500 mb-4">{news.date}</div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {news.title}
            </h1>

            <div className="prose prose-lg max-w-none text-gray-700">
              {news.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-4 whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Diterbitkan oleh: <span className="font-semibold">Admin Yayasan</span>
                </div>
                <button
                  onClick={() => navigate("/")}
                  className="text-green-600 hover:text-green-800 font-semibold"
                >
                  Lihat Berita Lainnya →
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
