import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";

const EditSiswa = () => {
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [jurusan, setJurusan] = useState("");
  const {id} = useParams()
  const navigate = useNavigate();

  const updateSiswa = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8000/siswa/${id}`, {
      nama: nama,
      alamat: alamat,
      tanggal: tanggal, // langsung kirim value date dari input
      jurusan: jurusan,
    });
    navigate("/");
  };

  useEffect(()=>{
        const getSiswaById = async() => {
            const response = await axios.get(`http://localhost:8000/siswa/${id}`)
            setNama(response.data.nama)
            setAlamat(response.data.alamat)
            setTanggal(response.data.tanggal)
            setJurusan(response.data.jurusan)
        }
        getSiswaById()

    }, [id])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold text-gray-700 text-center mb-6">
          Tambah Siswa
        </h2>

        <form onSubmit={updateSiswa} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1">Nama</label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Masukkan nama siswa"
              required
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Alamat</label>
            <input
              type="text"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Masukkan alamat siswa"
              required
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Tanggal Lahir</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Jurusan</label>
            <input
              type="text"
              value={jurusan}
              onChange={(e) => setJurusan(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Masukkan jurusan siswa"
              required
            />
          </div>

          <div className="flex items-center justify-between mt-6">
            <Link
              to="/"
              className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg transition"
            >
              Kembali
            </Link>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSiswa;
