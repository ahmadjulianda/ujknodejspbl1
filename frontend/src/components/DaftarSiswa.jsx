import axios from "axios";
import React from "react";
import useSWR, { useSWRConfig } from "swr";
import { Link } from "react-router-dom";

const fetcher = async () => {
  const response = await axios.get("http://localhost:8000/siswa", {
    headers: { Accept: "application/json" },
  });
  return response.data;
};

const formatTanggal = (tanggal) => {
  if (!tanggal) return "-";
  const date = new Date(tanggal);
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const DaftarSiswa = () => {
  const { mutate } = useSWRConfig();
  const { data, error } = useSWR("http://localhost:8000/siswa", fetcher);

  if (error) return <h1 className="text-red-600 text-center mt-6">Terjadi kesalahan...</h1>;
  if (!data) return <h1 className="text-gray-500 text-center mt-6">Memuat data...</h1>;

  const deleteSiswa = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      await axios.delete(`http://localhost:8000/siswa/${id}`);
      mutate("http://localhost:8000/siswa");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-700">Daftar Siswa</h1>
          <Link
            to="/tambah"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
          >
            + Tambah Siswa
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm text-left">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-2 px-3">Kode Siswa</th>
                <th className="py-2 px-3">Nama</th>
                <th className="py-2 px-3">Alamat</th>
                <th className="py-2 px-3">Tanggal</th>
                <th className="py-2 px-3">Jurusan</th>
                <th className="py-2 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((siswa, idx) => (
                <tr
                  key={siswa.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-2 px-3">{idx + 1}</td>
                  <td className="py-2 px-3">{siswa.nama}</td>
                  <td className="py-2 px-3">{siswa.alamat}</td>
                  <td className="py-2 px-3">{formatTanggal(siswa.tanggal)}</td>
                  <td className="py-2 px-3">{siswa.jurusan}</td>
                  <td className="py-2 px-3 text-center">
                    <div className="flex justify-center gap-2">
                      <Link
                        to={`/edit/${siswa.id}`}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md transition"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deleteSiswa(siswa.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DaftarSiswa;
