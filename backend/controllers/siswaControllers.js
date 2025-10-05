import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient

export const getAllSiswa = async(req, res) => {
    try {
        const response = await prisma.data_siswa.findMany()
        res.status(200).json(response)
    } catch (error) {
        res.status(400).json({message : error.message})
    }
}

export const getSiswabyId = async(req, res) => {
    try {
        const response = await prisma.data_siswa.findUnique({
            where : {
                id : Number(req.params.id)
            }
        })
        res.status(200).json(response)
    } catch (error) {
        res.status(401).json({message : error.message})
    }
}

export const createSiswa = async(req, res) => {
    try {
        const {nama, alamat, tanggal, jurusan} = req.body

        const tanggalDate = new Date(tanggal)

        const response = await prisma.data_siswa.create({
            data : {
                nama : nama, 
                alamat : alamat, 
                tanggal : tanggalDate,
                jurusan : jurusan
            }
        })
        res.status(200).json(response)
    } catch (error) {
        res.status(402).json({message : error.message})
    }
}

export const updateSiswa = async(req, res) => {
    try {
        const {nama, alamat, tanggal, jurusan} = req.body
        const tanggalDate = new Date(tanggal)
        const response = await prisma.data_siswa.update({
             where : {
                id : Number(req.params.id)
            },
            data : {
                nama : nama, 
                alamat : alamat, 
                tanggal : tanggalDate,
                jurusan : jurusan
            }
        })
        res.status(200).json(response)
    } catch (error) {
        res.status(403).json({message : error.message})
    }
}

export const deleteSiswa = async(req, res) => {
    try {
        const response = await prisma.data_siswa.delete({
            where : {
                id : Number(req.params.id)
            }
        })
        res.status(200).json(response)
    } catch (error) {
        res.status(405).json({message : error.message})
    }
}