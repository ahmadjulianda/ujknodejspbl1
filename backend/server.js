import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import siswaRoute from './routes/siswaRoute.js'

dotenv.config()

const app = express()

app.use(cors({credentials:true, origin:'http://localhost:3000'}))
app.use(express.json())
app.use(siswaRoute)

const PORT = 8000
app.listen(PORT, ()=>{
    console.log('server berjalan di localhost 8000');
})