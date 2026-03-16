import mongoose, { mongo } from 'mongoose';


const UserSchema = new mongoose.Schema({
    connectCode:{
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 30,
    },
    username: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 30,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 30,
        lowercase: true,
    },
    password : {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 30,
    }
});

export default mongoose.model('User', UserSchema);