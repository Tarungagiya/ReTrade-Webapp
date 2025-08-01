const express = require("express")
const itemRoutes = require("./src/routes/itemRoutes")
const path = require("path")
const cors = require("cors")

const connectDB = require("./src/config/db")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000

connectDB()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, './public/uploads')))

app.use('/api/items', itemRoutes)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})