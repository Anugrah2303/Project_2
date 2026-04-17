import { userModel } from "../models/user.model.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import fs from 'fs'

export const registerUser = async (req, res) => {
    try {

        if (!req.body) {
            return res.status(400).json({ message: "Body missing" });
        }

        let user = await userModel.findOne({
            $or: [
                { userName: req.body.userName },
                { emailId: req.body.emailId }
            ]
            , isDeleted: false
        });

        if (user) {
            return res.status(404).json({ success: false, message: 'User already registered, please log in...' });
        }

        const newPassword = await bcrypt.hash(req.body.password, 10);
        let imagePath = '';

        if (req.file) imagePath = `/Image/${req.file.filename}`;

        user = await userModel.create({
            ...req.body,
            password: newPassword,
            profileImage: imagePath
        });

        return res.status(201).json({ success: true, message: "Success registered", data: user });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const loginUser = async (req, res) => {
    try {

        if (!req.body) {
            return res.status(400).json({ message: "Body missing" });
        }

        const user = await userModel.findOne({ emailId: req.body.emailId, isDeleted: false });

        if (!user) return res.status(404).json({ message: 'please register first...' });

        const match = await bcrypt.compare(req.body.password, user.password);
        if (!match) return res.status(400).json({ message: "password not match" });

        const token = jwt.sign({ userId: user._id }, 'userToken');

        return res.status(200).json({ message: "Successfully login", token });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const updateUser = async (req, res) => {
    try {
        let imagePath = req.user.profileImage;

        if (req.file) {
            if (fs.existsSync(`public${imagePath}`)) {
                fs.unlinkSync(`public${imagePath}`)
            }
            imagePath = `/Image/${req.file.filename}`;
        }

        const newUser = await userModel.findByIdAndUpdate(
            req.user._id,
            {
                ...req.body,
                profileImage: imagePath
            },
            {
                returnDocument: 'after'
            })

        return res.status(200).json({ success: true, message: "Successfully updated...", newUser });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const deleteUser = async (req, res) => {
    try {

        const findUser = await userModel.findOne({ _id: req.user._id, isDeleted: false });

        if (!findUser) return res.json({ success: false, message: 'user not found...' })

        const user = await userModel.findByIdAndUpdate(req.user._id, { isDeleted: true });

        return res.status(200).json({ success: true, message: "Successfully deleted...", user });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const fetchUser = async (req, res) => {
    try {

        let { userName, allUser } = req.query;

        if (userName && allUser) return res.json({ success: false, message: 'enter only one filed' });

        if (allUser) {
            if (req.user.role !== 'admin') {
                return res.status(403).json({ message: "Access denied" });
            }

            const users = await userModel.find();

            if (users.length === 0) return res.json({ success: false, message: 'not single user found...' });

            return res.json({ success: true, message: "all users", data: users })
        }
        else {
            if (!userName) userName = req.user.userName

            const user = await userModel.findOne({ userName: { $regex: userName, $options: "i" } })

            if (!user) return res.status(404).json({ message: 'User not found' });

            return res.status(200).json({ success: true, message: "Success", user });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const changePassword = async (req, res) => {
    try {
        const { password, newPassword } = req.body;
        console.log("password:", password);
        console.log("user password:", req.user.password);

        if (!password || !newPassword) {
            return res.status(400).json({ success: false, message: "Please enter both passwords" });
        }

        const isMatch = await bcrypt.compare(password, req.user.password);

        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Old password not match" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        await userModel.findByIdAndUpdate(req.user._id, { password: hashedPassword });

        return res.status(200).json({ success: true, message: "Password updated successfully" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

