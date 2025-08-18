const mongoose = require('mongoose')

const connectDB = async ()  => {
    try{
        await mongoose.connect(process.env.DB_URL)
        console.log('connected yo db')
    }catch(error){
        console.error(error)
        process.exit(1)
    }
}

module.exports = connectDB;