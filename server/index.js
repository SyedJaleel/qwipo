const express = require('express')
const sqlite3 = require('sqlite3').verbose()
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json()) // To parse JSON request bodies

// Connect to SQLite database
const db = new sqlite3.Database('./database.db', err => {
  if (err) {
    console.error(err.message)
  }
  console.log('Connected to the SQLite database.')
})

// GET all customers
app.get('/api/customers', (req, res) => {
  const sql = 'SELECT * FROM customers'
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(400).json({error: err.message})
      return
    }
    res.json({
      message: 'success',
      data: rows,
    })
  })
})

app.post('/api/customers/:id/addresses', (req, res) => {
  const {address_details, city, state, pin_code} = req.body
  db.run(
    `INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?,?,?,?,?)`,
    [req.params.id, address_details, city, state, pin_code],
    function (err) {
      if (err) return res.status(400).json({error: err.message})
      res.json({id: this.lastID})
    },
  )
})

app.get('/api/customers/:id/addresses', (req, res) => {
  db.all(
    `SELECT * FROM addresses WHERE customer_id=?`,
    [req.params.id],
    (err, rows) => {
      if (err) return res.status(400).json({error: err.message})
      res.json(rows)
    },
  )
})

app.put('/api/addresses/:addressId', (req, res) => {
  const {address_details, city, state, pin_code} = req.body
  db.run(
    `UPDATE addresses SET address_details=?, city=?, state=?, pin_code=? WHERE id=?`,
    [address_details, city, state, pin_code, req.params.addressId],
    function (err) {
      if (err) return res.status(400).json({error: err.message})
      res.json({updated: this.changes})
    },
  )
})

app.delete('/api/addresses/:addressId', (req, res) => {
  db.run(
    `DELETE FROM addresses WHERE id=?`,
    [req.params.addressId],
    function (err) {
      if (err) return res.status(400).json({error: err.message})
      res.json({deleted: this.changes})
    },
  )
})

const PORT = 5000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
