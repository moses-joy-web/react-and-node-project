const express = require('express')
const app = express()
const userRouter = require('./routes/user.routes')
const cors = require('cors')
const bodyParser = require('body-parser')
app.use(cors("*"))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
bodyParser.urlencoded({extended:true})

app.use("/", userRouter)
app.listen('3000',()=>{
    console.log('server is running');
})

