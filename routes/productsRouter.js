import express from 'express'
import { getAllProducts } from '../controllers/productsController.js'

export const productRouter = express.Router()

productRouter.get('/', getAllProducts)