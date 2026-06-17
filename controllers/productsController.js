import express from 'express'
import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'

export const getAllProducts = async(req, res) => {
    const db = await open({
        filename: path.join('database', 'database.db'),
        driver: sqlite3.Database
    })
    try {
        let query = `SELECT * FROM products`
        let values = []

        const { genre } = req.query

        if(genre) {
            query+= ' WHERE genre = ?'
            values.push(genre)
        }

        const products = await db.all(query, values)
        console.log(products)

        res.json(products)

    }   catch(err) {

        res.status(500).json({error: 'Failed to fetch products', details: err.message})

    }   finally {
        
        await db.close()
    }
   
    
}

