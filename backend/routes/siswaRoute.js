import express from "express";
import {getAllSiswa, getSiswabyId, createSiswa, updateSiswa, deleteSiswa} from '../controllers/siswaControllers.js'

const route = express.Router()

route.get('/siswa', getAllSiswa)
route.get('/siswa/:id', getSiswabyId)
route.post('/siswa', createSiswa)
route.put('/siswa/:id', updateSiswa)
route.delete('/siswa/:id', deleteSiswa)

export default route