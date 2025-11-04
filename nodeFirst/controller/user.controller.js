const userModel = require('../model/user.model')
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const cloudinary = require('cloudinary').v2;

let myScrete = process.env.SECRETE_KEY

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})


const signup = (req, res) => {
    const { firstName, lastName, email, password } = req.body
    
    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            return res.status(500).send({ message: 'Error hashing password', error: err });
        }

        const user = new userModel({ firstName, lastName, email, password: hashedPassword });

        let convertedFile = req.body.file;
        cloudinary.uploader.upload(convertedFile, { folder: "/userImages" }, (err, uploaded) => {
            if (err) {
                if (err.http_code === 413) {
                    return res.status(413).send({ message: 'Image is too large', error: err });
                }
                return res.status(500).send({ message: 'Image upload failed', error: err });
            }
            user.image = uploaded.secure_url;
            user.save()
                .then((result) => {
                    res.status(201).json({ status: 201, message: "User created successfully", user: result, image: uploaded.secure_url });
                })
                .catch((error) => {
                    res.status(500).send({ message: 'Something went wrong', error });
                });
        });
    });
}

const login = (req, res) => {
    const { email, password } = req.body;
    userModel.findOne({ email })
        .then((reply) => {
            if (!reply) {
                return res.status(401).send({ message: 'Invalid Email', status: 401 });
            }
            bcrypt.compare(password, reply.password)
                .then((compareRespond) => {
                    if (compareRespond === true) {
                        let token = jwt.sign({ email }, myScrete, { expiresIn: '1m' });
                        res.send({ message: `User logged in Successfully`, token, status: 200 });
                    } else {
                        res.status(401).send({ message: 'Invalid Password', status: 401 });
                    }
                }).catch((err) => {
                    console.log(err);
                    res.status(500).send({ message: 'Something went wrong', error: err });
                });
        }).catch((err) => {
            console.log(err);
            res.status(500).send({ message: 'Something went wrong', error: err });
        });
}

const verifyToken = (req, res) => {
    let TokenToVerify = req.body.token
    jwt.verify(TokenToVerify, myScrete, (err, decoded) => {
        res.send({ decoded, message: "Token Verify", status: 200, TokenToVerify, valid: true })
    })
}
const getUserInfo = (req, res) => {
    const token = req.headers.authorization?.split(" ")[1]; // Extract token from Bearer header

    if (!token) {
        return res.status(401).json({ message: "No token provided", status: 401 });
    }

    jwt.verify(token, myScrete, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Invalid or expired token", status: 403 });
        }

        userModel.findOne({ email: decoded.email }, { password: 0 }) // Exclude password from response
            .then((user) => {
                if (!user) {
                    return res.status(404).json({ message: "User not found", status: 404 });
                }
                res.json({ status: 200, message: "User details fetched successfully", user });
            })
            .catch((error) => {
                res.status(500).json({ message: "Something went wrong", error });
            });
    });
};


module.exports = { signup, login, verifyToken, getUserInfo }