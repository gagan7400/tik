let mongoose = require("mongoose")

let ConnectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOURL);
        console.log("Database connected successfully")
    } catch (error) {
        console.log(error)
    }
}
module.exports = ConnectDB;


