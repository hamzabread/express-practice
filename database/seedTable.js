import path from 'node:path'
import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import { vinyl } from '../data/data.js'

const seedTable = async() => {

    const db = await open({
        filename: path.join('database', 'database.db'),
        driver: sqlite3.Database
    })

    try{

        await db.exec('BEGIN TRANSACTION')

        for(const {title, artist, price, image, year, genre, stock} of vinyl) {
            await db.run(`INSERT INTO products(title, artist, price, image, year, genre, stock) VALUES(?, ?, ?, ?, ?, ?, ?)`,
                [title, artist, price, image, year, genre, stock]
            )
        }

        await db.exec('COMMIT')
        console.log('All insertions completed successfully')
    
    }   catch(err) {

        await db.exec('ROLLBACK')
        console.log(err)

    }   finally {

        await db.close()
        console.log('database connection closed')
    }

   
}

seedTable()