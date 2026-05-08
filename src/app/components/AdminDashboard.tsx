import { useState } from "react";
import { FileText, Image, Users, CheckCircle, X, Eye, Lock, LogOut, Clock, XCircle } from "lucide-react";

type Tab = "pendaftar" | "berita" | "galeri";

type Registrant = {
  id: string;
  nama: string;
  jenjang: string;
  tanggalDaftar: string;
  status: "menunggu" | "terverifikasi" | "ditolak";
  email: string;
  telepon: string;
};

type NewsItem = {
  id: number;
  title: string;
  date: string;
  content: string;
  published: boolean;
};

export function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("pendaftar");
  const [selectedRegistrant, setSelectedRegistrant] = useState<Registrant | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [registrants, setRegistrants] = useState<Registrant[]>([
    {
      id: "PPDB171456789012",
      nama: "Ahmad Fauzi",
      jenjang: "SDIT",
      tanggalDaftar: "1 Mei 2026",
      status: "menunggu",
      email: "ahmad@example.com",
      telepon: "081234567890"
    },
    {
      id: "PPDB171456789013",
      nama: "Siti Nurhaliza",
      jenjang: "PAUD",
      tanggalDaftar: "30 April 2026",
      status: "terverifikasi",
      email: "siti@example.com",
      telepon: "081234567891"
    },
    {
      id: "PPDB171456789014",
      nama: "Budi Santoso",
      jenjang: "Pesantren",
      tanggalDaftar: "29 April 2026",
      status: "menunggu",
      email: "budi@example.com",
      telepon: "081234567892"
    },
    {
      id: "PPDB171456789015",
      nama: "Dewi Lestari",
      jenjang: "SDIT",
      tanggalDaftar: "28 April 2026",
      status: "ditolak",
      email: "dewi@example.com",
      telepon: "081234567893"
    }
  ]);

  const [newsItems, setNewsItems] = useState<NewsItem[]>([
    {
      id: 1,
      title: "Pembukaan PPDB Tahun Ajaran 2026/2027",
      date: "1 Mei 2026",
      content: "Yayasan Darul Furqan Pariaman membuka pendaftaran peserta didik baru untuk PAUD, SDIT, SDIT Alam, dan Pondok Pesantren.",
      published: true
    },
    {
      id: 2,
      title: "Peresmian Bangunan SDIT Alam",
      date: "20 April 2026",
      content: "Alhamdulillah, pembangunan gedung SDIT Alam telah selesai dan siap digunakan untuk kegiatan belajar mengajar.",
      published: true
    },
    {
      id: 3,
      title: "Peningkatan Fasilitas Asrama Santri",
      date: "15 April 2026",
      content: "Penambahan kamar asrama dan fasilitas pendukung untuk kenyamanan para santri dalam menuntut ilmu.",
      published: false
    }
  ]);

  const [showAddNews, setShowAddNews] = useState(false);
  const [newNewsTitle, setNewNewsTitle] = useState("");
  const [newNewsContent, setNewNewsContent] = useState("");

  const handleAddNews = () => {
    if (newNewsTitle && newNewsContent) {
      const newNews: NewsItem = {
        id: Math.max(...newsItems.map(n => n.id)) + 1,
        title: newNewsTitle,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        content: newNewsContent,
        published: false
      };
      setNewsItems([...newsItems, newNews]);
      setNewNewsTitle("");
      setNewNewsContent("");
      setShowAddNews(false);
    }
  };

  const handleDeleteNews = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      setNewsItems(newsItems.filter(n => n.id !== id));
    }
  };

  const handleTogglePublish = (id: number) => {
    setNewsItems(newsItems.map(n =>
      n.id === id ? { ...n, published: !n.published } : n
    ));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
    } else {
      alert("Username atau password salah!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  const updateRegistrantStatus = (id: string, status: "terverifikasi" | "ditolak") => {
    setRegistrants(prev =>
      prev.map(reg => reg.id === id ? { ...reg, status } : reg)
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "menunggu":
        return <span className="px-4 py-1.5 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium border border-yellow-300">Menunggu</span>;
      case "terverifikasi":
        return <span className="px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-300">Terverifikasi</span>;
      case "ditolak":
        return <span className="px-4 py-1.5 bg-red-100 text-red-800 rounded-full text-sm font-medium border border-red-300">Ditolak</span>;
      default:
        return null;
    }
  };

  const filteredRegistrants = registrants.filter(reg => {
    const matchesStatus = filterStatus === "all" || reg.status === filterStatus;
    const matchesSearch = reg.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          reg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          reg.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: registrants.length,
    menunggu: registrants.filter(r => r.status === "menunggu").length,
    terverifikasi: registrants.filter(r => r.status === "terverifikasi").length,
    ditolak: registrants.filter(r => r.status === "ditolak").length,
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Lock className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
              <p className="text-gray-600">
                Yayasan Darul Furqan Pariaman - Silakan login untuk mengakses dashboard
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="admin"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Login
              </button>

              <p className="text-center text-sm text-gray-600">
                Demo: username: <span className="font-semibold">admin</span>, password: <span className="font-semibold">admin123</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Dashboard Admin</h1>
            <p className="text-gray-600">Yayasan Darul Furqan Pariaman - Kelola konten dan data sekolah</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">Total Pendaftar</h3>
              <Users className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.total}</div>
            <p className="text-sm text-gray-600">Semua pendaftaran</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">Menunggu Verifikasi</h3>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.menunggu}</div>
            <p className="text-sm text-gray-600">Perlu ditindaklanjuti</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">Terverifikasi</h3>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.terverifikasi}</div>
            <p className="text-sm text-gray-600">Pendaftar diterima</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">Ditolak</h3>
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.ditolak}</div>
            <p className="text-sm text-gray-600">Pendaftar tidak lolos</p>
          </div>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab("pendaftar")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
              activeTab === "pendaftar"
                ? "bg-gray-900 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="font-medium">Pendaftar PPDB</span>
          </button>
          <button
            onClick={() => setActiveTab("berita")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
              activeTab === "berita"
                ? "bg-gray-900 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="font-medium">Kelola Konten</span>
          </button>
          <button
            onClick={() => setActiveTab("galeri")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
              activeTab === "galeri"
                ? "bg-gray-900 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            <Image className="w-4 h-4" />
            <span className="font-medium">Kelola Galeri</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">

          <div className="p-6">
            {activeTab === "pendaftar" && (
              <div>
                <div className="mb-6 flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Data Pendaftar PPDB</h2>
                    <p className="text-gray-600 text-sm">Kelola dan verifikasi pendaftaran siswa baru</p>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Cari nama, email, atau no. pendaftaran..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-64"
                    />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="all">Semua Status</option>
                      <option value="menunggu">Menunggu</option>
                      <option value="terverifikasi">Terverifikasi</option>
                      <option value="ditolak">Ditolak</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">No. Pendaftaran</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Nama Lengkap</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Email</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Telepon</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Jenjang</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Tanggal</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredRegistrants.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                            Tidak ada data yang ditemukan
                          </td>
                        </tr>
                      ) : (
                        filteredRegistrants.map((reg) => (
                          <tr key={reg.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4 text-sm text-gray-900 font-medium">{reg.id}</td>
                            <td className="px-4 py-4 text-sm text-blue-600 font-medium">
                              <button
                                onClick={() => setSelectedRegistrant(reg)}
                                className="hover:underline"
                              >
                                {reg.nama}
                              </button>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-600">{reg.email}</td>
                            <td className="px-4 py-4 text-sm text-gray-600">{reg.telepon}</td>
                            <td className="px-4 py-4 text-sm text-gray-900">{reg.jenjang}</td>
                            <td className="px-4 py-4 text-sm text-gray-600">{reg.tanggalDaftar}</td>
                            <td className="px-4 py-4">{getStatusBadge(reg.status)}</td>
                            <td className="px-4 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => setSelectedRegistrant(reg)}
                                  className="p-2 hover:bg-blue-50 rounded-full transition-colors"
                                  title="Lihat Detail"
                                >
                                  <Eye className="w-5 h-5 text-blue-600" />
                                </button>
                                {reg.status === "menunggu" && (
                                  <>
                                    <button
                                      onClick={() => updateRegistrantStatus(reg.id, "terverifikasi")}
                                      className="p-2 hover:bg-green-50 rounded-full transition-colors"
                                      title="Verifikasi"
                                    >
                                      <CheckCircle className="w-5 h-5 text-green-600" />
                                    </button>
                                    <button
                                      onClick={() => updateRegistrantStatus(reg.id, "ditolak")}
                                      className="p-2 hover:bg-red-50 rounded-full transition-colors"
                                      title="Tolak"
                                    >
                                      <XCircle className="w-5 h-5 text-red-600" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {selectedRegistrant && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-gray-900">Detail Pendaftar</h3>
                        <button
                          onClick={() => setSelectedRegistrant(null)}
                          className="p-2 hover:bg-gray-100 rounded-full"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700">No. Pendaftaran</label>
                            <p className="text-gray-900 font-semibold">{selectedRegistrant.id}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Status</label>
                            <div className="mt-1">{getStatusBadge(selectedRegistrant.status)}</div>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Nama Lengkap</label>
                            <p className="text-gray-900">{selectedRegistrant.nama}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Jenjang</label>
                            <p className="text-gray-900">{selectedRegistrant.jenjang}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Email</label>
                            <p className="text-gray-900">{selectedRegistrant.email}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Telepon</label>
                            <p className="text-gray-900">{selectedRegistrant.telepon}</p>
                          </div>
                          <div className="col-span-2">
                            <label className="text-sm font-medium text-gray-700">Tanggal Daftar</label>
                            <p className="text-gray-900">{selectedRegistrant.tanggalDaftar}</p>
                          </div>
                        </div>
                        {selectedRegistrant.status === "menunggu" && (
                          <div className="flex gap-2 pt-4 border-t">
                            <button
                              onClick={() => {
                                updateRegistrantStatus(selectedRegistrant.id, "terverifikasi");
                                setSelectedRegistrant(null);
                              }}
                              className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                            >
                              Terima Pendaftar
                            </button>
                            <button
                              onClick={() => {
                                updateRegistrantStatus(selectedRegistrant.id, "ditolak");
                                setSelectedRegistrant(null);
                              }}
                              className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                            >
                              Tolak Pendaftar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "berita" && (
              <div>
                <div className="mb-6 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Kelola Berita & Pengumuman</h2>
                    <p className="text-gray-600 text-sm">Tambah dan edit berita sekolah</p>
                  </div>
                  <button
                    onClick={() => setShowAddNews(true)}
                    className="bg-gray-900 text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                  >
                    Tambah Berita
                  </button>
                </div>

                {showAddNews && (
                  <div className="mb-6 border border-gray-200 rounded-lg p-6 bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Tambah Berita Baru</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Judul Berita</label>
                        <input
                          type="text"
                          value={newNewsTitle}
                          onChange={(e) => setNewNewsTitle(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Masukkan judul berita"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Konten Berita</label>
                        <textarea
                          value={newNewsContent}
                          onChange={(e) => setNewNewsContent(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          rows={4}
                          placeholder="Masukkan konten berita"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleAddNews}
                          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Simpan
                        </button>
                        <button
                          onClick={() => {
                            setShowAddNews(false);
                            setNewNewsTitle("");
                            setNewNewsContent("");
                          }}
                          className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {newsItems.map((news) => (
                    <div key={news.id} className="border border-gray-200 rounded-lg p-6 bg-white">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{news.title}</h3>
                          <p className="text-sm text-gray-500 mb-2">{news.date}</p>
                          <p className="text-gray-600 text-sm">{news.content}</p>
                        </div>
                        <span className={`ml-4 px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                          news.published ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }`}>
                          {news.published ? "Terpublikasi" : "Draft"}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleTogglePublish(news.id)}
                          className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                          {news.published ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          onClick={() => handleDeleteNews(news.id)}
                          className="px-4 py-2 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "galeri" && (
              <div>
                <div className="mb-6 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Kelola Galeri Foto</h2>
                    <p className="text-gray-600 text-sm">Upload dan kelola foto kegiatan sekolah</p>
                  </div>
                  <button className="bg-gray-900 text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                    Upload Foto
                  </button>
                </div>

                <div className="border border-blue-100 bg-blue-50 rounded-lg p-4 text-sm text-gray-700">
                  Fitur manajemen galeri untuk upload, edit, dan hapus foto. Dalam versi production, ini akan terhubung dengan sistem penyimpanan file.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
