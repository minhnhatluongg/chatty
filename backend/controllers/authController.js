import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import generateUniqueConnectCode from '../utils/generateUniqueConnectCode.js';
import jwt from 'jsonwebtoken';


class AuthController {
    static async register(req, res) {
        try {
            const { fullName, username, email, password } = req.body;
            if (!fullName || !username || !email || !password) {
                return res.status(400).json({ message: 'All fields are required' });
            }
            if (password.length < 6 || password.length > 30) {
                return res.status(400).json({ message: 'Password must be between 6 and 30 characters' });
            }
            const existingUser = await User.findOne({
                $or: [{ email }, { username }]
            });
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' });
            }

            //hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            const user = new User({
                username,
                email,
                fullName,
                password: hashedPassword,
                connectCode: await generateUniqueConnectCode(),
            });
            await user.save();
            res.status(201).json({ message: 'User created successfully' });
        }
        catch (err) {
            console.error('Error in register:', err);
            res.status(500).json({ message: 'Server error' });
        }
    };

    static async login(req, res) {
        try { 
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: 'Email and password are required' });
            }

            const user = await User.findOne({ email });
            if (!user) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign({ userId: user._id },
                process.env.JWT_SECRET,
                { expiresIn: '7d' });
            res.cookie("jwt", token, {
                maxAge: 7 * 24 * 60 * 60 * 1000,
                httpOnly: true,
                secure: process.env.NODE_ENV !== 'development',
                sameSite: 'strict',
            });

            res.status(200).json({
                message: 'Login successful', user: {
                    fullName: user.fullName,
                    username: user.username,
                    email: user.email,
                    connectCode: user.connectCode
                }
            });
        }
        catch (err) {
            console.error('Error in login:', err);
            res.status(500).json({ message: 'Server error' });
        }
    }

    static async me(req, res) {
        try {
            const User = await User.findById(req.user.id).select('-password');
            if (!User) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({
                user: {
                    fullName: User.fullName,
                    username: User.username,
                    email: User.email,
                    connectCode: User.connectCode
                }
            });
        } catch (err) {
            console.error('Error in me:', err);
            res.status(500).json({ message: 'Server error' });
        }
    }

    static async logout(req, res) {
        try {
            res.clearCookie('jwt');
            res.status(200).json({ message: 'Logout successful' });
        } catch (err) {
            console.error('Error in logout:', err);
            res.status(500).json({ message: 'Server error' });
        }
    }

}

export default AuthController;

