import { useState } from "react";
import { useForm } from "react-hook-form";
import { FileText, Calendar, User, Upload } from "lucide-react";

type FormData = {
  namaLengkap: string;
  namaPanggilan: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  alamat: string;
  jenjang: string;
  nomorTelepon: string;
  email: string;
  asalSekolah: string;
  namaOrangTua: string;
  teleponOrangTua: string;
  pekerjaan: string;
};

type Tab = "informasi" | "formulir" | "status";

export function PPDB() {
  const [activeTab, setActiveTab] = useState<Tab>("informasi");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File | null }>({
    aktaKelahiran: null,
    kartuKeluarga: null,
    pasFoto: null,
  });

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const handleFileChange = (fileType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setUploadedFiles((prev) => ({ ...prev, [fileType]: file }));
  };

  const onSubmit = (data: FormData) => {
    console.log("Form data:", data);
    console.log("Uploaded files:", uploadedFiles);
    setHasSubmitted(true);
    setActiveTab("status");
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl mb-3 text-gray-900 font-bold">
            Pendaftaran Peserta Didik Baru
          </h1>
          <p className="text-gray-600">
            Yayasan Darul Furqan Pariaman - Tahun Ajaran 2026/2027
          </p>
        </div>

        <div className="flex justify-center mb-8 gap-4">
          <button
            onClick={() => setActiveTab("informasi")}
            className={`px-12 py-3 rounded-full transition-all ${
              activeTab === "informasi"
                ? "bg-white shadow-md border-2 border-gray-300 text-gray-900"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            Informasi
          </button>
          <button
            onClick={() => setActiveTab("formulir")}
            className={`px-12 py-3 rounded-full transition-all ${
              activeTab === "formulir"
                ? "bg-white shadow-md border-2 border-gray-300 text-gray-900"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            Formulir
          </button>
          <button
            onClick={() => setActiveTab("status")}
            className={`px-12 py-3 rounded-full transition-all ${
              activeTab === "status"
                ? "bg-white shadow-md border-2 border-gray-300 text-gray-900"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            Status
          </button>
        </div>

        {activeTab === "informasi" && (
          <div className="bg-white rounded-lg p-8 max-w-6xl mx-auto">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Persyaratan Pendaftaran</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Akta Kelahiran (scan/foto)</li>
                <li>• Kartu Keluarga (scan/foto)</li>
                <li>• Pas Foto 3x4 berwarna (file digital)</li>
                <li>• Ijazah atau Surat Keterangan Lulus (untuk jenjang tertentu)</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Jenjang Pendidikan</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">PAUD</h4>
                  <p className="text-gray-600 text-sm">Pendidikan Anak Usia Dini (Usia 3-5 tahun)</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">SDIT Alam</h4>
                  <p className="text-gray-600 text-sm">Sekolah Dasar Islam Terpadu berbasis Alam</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Pondok Pesantren</h4>
                  <p className="text-gray-600 text-sm">Pendidikan Islam dengan sistem asrama</p>
                </div>
              </div>
            </div>

            <div className="border border-blue-100 bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Catatan:</span> Pastikan semua data yang diisi sudah benar dan berkas yang diunggah sesuai dengan ketentuan. Pendaftaran yang tidak lengkap tidak akan diproses.
              </p>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => setActiveTab("formulir")}
                className="bg-gray-900 text-white px-10 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
              >
                Mulai Pendaftaran
              </button>
            </div>
          </div>
        )}

        {activeTab === "formulir" && (
          <div className="bg-white rounded-lg p-8 max-w-5xl mx-auto">
            <h2 className="text-2xl mb-2 text-gray-900 font-bold">Formulir Pendaftaran</h2>
            <p className="text-gray-600 mb-8">Lengkapi data berikut dengan benar</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Data Peserta Didik</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Nama Lengkap *</label>
                    <input
                      {...register("namaLengkap", { required: "Nama lengkap wajib diisi" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Masukkan nama lengkap"
                    />
                    {errors.namaLengkap && (
                      <p className="text-red-600 text-sm mt-1">{errors.namaLengkap.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Nama Panggilan</label>
                    <input
                      {...register("namaPanggilan")}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Masukkan nama panggilan"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Tempat Lahir *</label>
                    <input
                      {...register("tempatLahir", { required: "Tempat lahir wajib diisi" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Masukkan tempat lahir"
                    />
                    {errors.tempatLahir && (
                      <p className="text-red-600 text-sm mt-1">{errors.tempatLahir.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Tanggal Lahir *</label>
                    <input
                      {...register("tanggalLahir", { required: "Tanggal lahir wajib diisi" })}
                      type="date"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="dd/mm/yyyy"
                    />
                    {errors.tanggalLahir && (
                      <p className="text-red-600 text-sm mt-1">{errors.tanggalLahir.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Jenis Kelamin *</label>
                    <select
                      {...register("jenisKelamin", { required: "Jenis kelamin wajib dipilih" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Pilih jenis kelamin</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                    {errors.jenisKelamin && (
                      <p className="text-red-600 text-sm mt-1">{errors.jenisKelamin.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Jenjang Pendidikan *</label>
                    <select
                      {...register("jenjang", { required: "Jenjang pendidikan wajib dipilih" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Pilih jenjang</option>
                      <option value="PAUD">PAUD</option>
                      <option value="SDIT">SDIT</option>
                      <option value="SDIT Alam">SDIT Alam</option>
                      <option value="Pondok Pesantren">Pondok Pesantren</option>
                    </select>
                    {errors.jenjang && (
                      <p className="text-red-600 text-sm mt-1">{errors.jenjang.message}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block mb-2 text-gray-900 font-medium">Alamat Lengkap *</label>
                    <textarea
                      {...register("alamat", { required: "Alamat wajib diisi" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      rows={3}
                      placeholder="Masukkan alamat lengkap"
                    ></textarea>
                    {errors.alamat && (
                      <p className="text-red-600 text-sm mt-1">{errors.alamat.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Nomor Telepon</label>
                    <input
                      {...register("nomorTelepon")}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Email</label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block mb-2 text-gray-900 font-medium">Asal Sekolah (jika ada)</label>
                    <input
                      {...register("asalSekolah")}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Masukkan asal sekolah"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Data Orang Tua / Wali</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Nama Orang Tua / Wali *</label>
                    <input
                      {...register("namaOrangTua", { required: "Nama orang tua wajib diisi" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Masukkan nama orang tua/wali"
                    />
                    {errors.namaOrangTua && (
                      <p className="text-red-600 text-sm mt-1">{errors.namaOrangTua.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 text-gray-900 font-medium">Nomor Telepon *</label>
                    <input
                      {...register("teleponOrangTua", { required: "Nomor telepon wajib diisi" })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="08xx-xxxx-xxxx"
                    />
                    {errors.teleponOrangTua && (
                      <p className="text-red-600 text-sm mt-1">{errors.teleponOrangTua.message}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block mb-2 text-gray-900 font-medium">Pekerjaan</label>
                    <input
                      {...register("pekerjaan")}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Masukkan pekerjaan"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <Upload className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Upload Berkas</h3>
                </div>

                <div className="space-y-4">
                  {[
                    { key: "aktaKelahiran", label: "Akta Kelahiran *" },
                    { key: "kartuKeluarga", label: "Kartu Keluarga *" },
                    { key: "pasFoto", label: "Pas Foto 3x4 *" },
                  ].map((file) => (
                    <div key={file.key}>
                      <label className="block mb-2 text-gray-900 font-medium">{file.label}</label>
                      <input
                        type="file"
                        onChange={(e) => handleFileChange(file.key, e)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-gray-900 file:text-white hover:file:bg-gray-800"
                        accept="image/*,.pdf"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-blue-100 bg-blue-50 rounded-lg p-4 mt-6">
                <p className="text-sm text-gray-700">
                  Dengan mengirimkan formulir ini, saya menyatakan bahwa semua data yang diisi adalah benar dan dapat dipertanggungjawabkan.
                </p>
              </div>

              <div className="flex justify-between items-center pt-6">
                <button
                  type="button"
                  onClick={() => setActiveTab("informasi")}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-medium"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="bg-gray-900 text-white px-10 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                >
                  Kirim Pendaftaran
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === "status" && (
          <div className="bg-white rounded-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl mb-2 text-gray-900 font-bold">Status Pendaftaran</h2>
            <p className="text-gray-600 mb-12">Pantau status pendaftaran Anda</p>

            {!hasSubmitted ? (
              <div className="text-center py-16">
                <FileText className="w-20 h-20 mx-auto mb-6 text-gray-300" />
                <p className="text-gray-600 mb-8 text-lg">Belum ada pendaftaran yang disubmit</p>
                <button
                  onClick={() => setActiveTab("formulir")}
                  className="bg-gray-900 text-white px-10 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                >
                  Mulai Pendaftaran
                </button>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-lg p-8">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
                  <div className="flex items-start gap-4">
                    <FileText className="w-8 h-8 text-yellow-600 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl mb-2 text-yellow-800 font-semibold">
                        Menunggu Verifikasi
                      </h3>
                      <p className="text-gray-700">Pendaftaran Anda sedang dalam proses verifikasi oleh admin.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between py-2 border-b">
                    <span>Nomor Pendaftaran:</span>
                    <span className="font-semibold">PPDB-2026-001234</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span>Tanggal Pendaftaran:</span>
                    <span className="font-semibold">5 Mei 2026</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span>Jenjang:</span>
                    <span className="font-semibold">SDIT</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
