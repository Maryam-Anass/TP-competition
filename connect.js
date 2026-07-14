const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
    try{
        const connStr = process.env.MONGODBURI;

        if (!connStr) {
            throw new Error('MONGODB_URI is not defined in your environment variables.');
        }

        const conn = await mongoose.connect(connStr);

        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;