import mongoose from 'mongoose';
export const connectDB = async () => {
    const url = process.env.MONGO_URL;
    if (!url) {
        console.error('MONGO_URL is not defined in environment variables');
        process.exit(1);
    }
    try {
        await mongoose.connect(url, {
            dbName: 'chatty',
        });
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
        process.exit(1);
    }

}