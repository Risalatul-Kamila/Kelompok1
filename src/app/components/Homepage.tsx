import { BookOpen, Users, Award, MapPin, Phone, Mail, Calendar, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import mapImage from "../../imports/image-1.png";

export function Homepage() {
  const stats = [
    { number: "2018", label: "Tahun Berdiri" },
    { number: "3", label: "Lembaga Pendidikan" },
    { number: "100%", label: "Komitmen Kualitas" }
  ];

  const features = [
    {
      icon: BookOpen,
      title: "SDIT Alam",
      description: "Sekolah Dasar Islam Terpadu berbasis alam"
    },
    {
      icon: Users,
      title: "Asrama Santri",
      description: "Fasilitas pondok pesantren modern"
    },
    {
      icon: Award,
      title: "Pendidikan Qur'ani",
      description: "Pembelajaran berbasis Al-Qur'an"
    },
    {
      icon: TrendingUp,
      title: "Digitalisasi Pendidikan",
      description: "Transformasi digital dalam operasional"
    }
  ];

  const news = [
    {
      id: "1",
      title: "Pembukaan PPDB Tahun Ajaran 2026/2027",
      date: "1 Mei 2026",
      excerpt: "Yayasan Darul Furqan Pariaman membuka pendaftaran peserta didik baru untuk PAUD, SDIT, SDIT Alam, dan Pondok Pesantren. Daftar sekarang!",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
    },
    {
      id: "2",
      title: "Peresmian Bangunan SDIT Alam",
      date: "20 April 2026",
      excerpt: "Alhamdulillah, pembangunan gedung SDIT Alam telah selesai dan siap digunakan untuk kegiatan belajar mengajar.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop"
    },
    {
      id: "3",
      title: "Peningkatan Fasilitas Asrama Santri",
      date: "15 April 2026",
      excerpt: "Penambahan kamar asrama dan fasilitas pendukung untuk kenyamanan para santri dalam menuntut ilmu.",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div>
      <section className="bg-green-600 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 font-bold">
            Yayasan Darul Furqan Pariaman
          </h1>
          <p className="text-base md:text-lg mb-10 max-w-3xl mx-auto">
            Lembaga pendidikan Islam yang membentuk generasi Qur'ani,<br />
            berkarakter, dan berprestasi sejak 2018
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/ppdb"
              className="inline-block bg-white text-gray-900 px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors"
            >
              Daftar Sekarang
            </Link>
            <Link
              to="/galeri"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-md font-medium hover:bg-white hover:text-green-600 transition-colors"
            >
              Lihat Galeri
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-900 font-bold">
            Profil Yayasan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gray-200 rounded-lg overflow-hidden aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop"
                  alt="Gedung Yayasan"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-gray-600 mb-8">
                Yayasan Darul Furqan Pariaman berdiri sejak tahun 2018 di Kota Pariaman, Sumatera Barat.
                Dengan komitmen penuh terhadap pendidikan Islam yang berkualitas, kami terus berkembang
                untuk membentuk generasi Qur'ani yang berakhlak mulia.
              </p>
              <h3 className="text-xl mb-4 text-gray-900 font-semibold">Visi</h3>
              <p className="text-gray-600 mb-6">
                Mewujudkan lembaga pendidikan Islam yang menghasilkan generasi Qurani,
                berakhlak mulia, cerdas, berprestasi, dan siap menjadi pemimpin masa depan
                dengan landasan nilai-nilai Islam dan kebangsaan.
              </p>
              <h3 className="text-xl mb-4 text-gray-900 font-semibold">Misi</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Menyelenggarakan pendidikan Islam yang berkualitas dan berkarakter</li>
                <li>Membentuk generasi yang hafal Al-Quran dan berakhlakul karimah</li>
                <li>Mengintegrasikan kurikulum nasional dengan pendidikan agama Islam</li>
                <li>Menyediakan fasilitas pembelajaran yang modern dan Islami</li>
                <li>Membangun kerjasama dengan orang tua dalam mendidik anak</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gray-200 rounded-lg overflow-hidden aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop"
                  alt="Gedung Sekolah"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl mb-6 text-gray-900 font-bold">Misi</h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">•</span>
                  <span>Menyelenggarakan pendidikan Islam yang berkualitas di Qur'an dan As-Sunnah</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">•</span>
                  <span>Mengintegrasikan kurikulum formal dengan pembelajaran berbasis alam dan lingkungan</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">•</span>
                  <span>Membudayakan teknologi digital untuk meningkatkan kualitas layanan pendidikan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <feature.icon className="w-12 h-12 mb-4 text-blue-600" />
                <h3 className="text-lg mb-2 text-gray-900 font-semibold">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-4 text-gray-900 font-bold">
            Transformasi Digital Pendidikan
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Di era digital yang semakin berkembang pesat, Yayasan Darul Furqan Pariaman berkomitmen memanfaatkan
            teknologi informasi untuk meningkatkan kualitas layanan pendidikan
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Dari Manual ke Digital</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Sistem informasi digital untuk efisiensi operasional sekolah</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Akses informasi 24/7 dari mana saja</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Pendaftaran online yang lebih mudah dan cepat</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Informasi yang transparan untuk seluruh masyarakat</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Pengelolaan konten yang lebih efektif dan responsif</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-gray-200 rounded-lg overflow-hidden aspect-video">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=450&fit=crop"
                  alt="Digital School"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-gray-200 rounded-lg overflow-hidden aspect-video">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=450&fit=crop"
                  alt="Modern Education"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-900 font-bold">
            Berita & Pengumuman
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.id}`}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4" />
                    {item.date}
                  </div>
                  <h3 className="text-lg mb-3 text-gray-900 font-semibold">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.excerpt}</p>
                  <span className="text-green-600 hover:text-green-800 font-semibold text-sm">
                    Baca Selengkapnya →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-900 font-bold">
            Hubungi Kami
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Kami siap membantu menjawab pertanyaan Anda dan memberikan informasi yang dibutuhkan
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Alamat</p>
                  <p className="text-gray-600">
                    Kota Pariaman, Sumatera Barat, Indonesia
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Telepon</p>
                  <p className="text-gray-600">(0751) 123-4567</p>
                  <p className="text-gray-600">0812-3456-7890</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Email</p>
                  <p className="text-gray-600">info@darulfurqanpariaman.sch.id</p>
                  <p className="text-gray-600">ppdb@darulfurqanpariaman.sch.id</p>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-gray-200 rounded-lg h-80 overflow-hidden">
                <img
                  src={mapImage}
                  alt="Peta Lokasi Yayasan Darul Furqan Pariaman"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
