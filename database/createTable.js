import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'

const createTable = async() => {

    try {
        const db = await open({
            filename: path.join('database', 'database.db'),
            driver: sqlite3.Database
        })

        await db.exec(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                artist TEXT NOT NULL,
                price REAL NOT NULL,
                image TEXT NOT NULL,
                year INTEGER,
                genre TEXT,
                stock INTEGER
            )
        `)

        await db.close()
        console.log('table is created')

    }   catch (err) {
            console.log(err)
        }
}

createTable()