import { connect } from "mongoose";

const connectDB = async () => {
    try {
        await connect(process.env.DB_PATH);
        console.log('Database connected...');
    } catch (error) {
        console.log('DB Error:', error.message);
        process.exit(1);
    }
};

export default connectDB;