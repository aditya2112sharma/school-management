const express = require("express")
const schoolRoutes = require('./routes/schoolRoutes')
require('dotenv').config();

const app = express()
app.use(express.json())
app.use('/api', schoolRoutes)
app.get('/',(req,res)=>{
    res.status(200).json({message: "Health Check Ok"})
})

const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`server started at port:${PORT}`)
})
