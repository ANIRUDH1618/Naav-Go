const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateTokens = (userId, role) => {
    const accessToken = jwt.sign({ id: userId, role }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: userId }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '30d' });
    return { accessToken, refreshToken };
};

const register = async (req, res) => {
    try {
        let { email, password, role } = req.body;
        
        email = email.trim().toLowerCase();

        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await User.create({ email, password: hashedPassword, role });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const login = async (req, res) => {
    try {
        let { email, password, role } = req.body;
        
        email = email.trim().toLowerCase();

        const user = await User.findOne({ email });
        
        if (!user) {
            return res.status(400).json({ message: 'Email not found. Please register first.' });
        }

        if (user.role !== role) {
            return res.status(400).json({ message: `Account exists, but it is registered as a ${user.role.toUpperCase()}. Please switch tabs.` });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Incorrect password.' });
        }

        const { accessToken, refreshToken } = generateTokens(user._id, user.role);

        user.refreshToken = refreshToken;
        await user.save();

        res.json({ accessToken, refreshToken, role: user.role });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { register, login };