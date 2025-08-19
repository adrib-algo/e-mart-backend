let express = require('express')
let dotenv = require('dotenv')
const connectDB = require('./config/db.config')
let app = express()
dotenv.config()

app.use(express.urlencoded({extended: true}))
app.use(express.json())

let buyerRoute = require('../e-mart/routs/buyer.route')
app.use('/api/buyer',buyerRoute)
let sellerRoute = require('../e-mart/routs/seller.route')
app.use('/api/seller',sellerRoute)
let productroute = require('../e-mart/routs/productroute')
app.use('/api/product',productroute)


connectDB()
    .then(()=>{
        app.listen(process.env.PORT,() => {
    console.log('server is running')
})
    })


// hello



