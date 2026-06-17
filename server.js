import express from 'express'
import cors from 'cors'
import { productRouter } from './routes/productsRouter.js'

const PORT = 8000

const app = express()

app.listen(PORT, () => console.log(`Server is listening on Port ${PORT}`))

app.use(cors())

app.use('/products', productRouter)

app.use((req, res) => {
    res.status(400).json({message: "Route not found"})
})

