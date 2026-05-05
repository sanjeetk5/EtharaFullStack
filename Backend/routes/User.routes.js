const express=require('express');
const {UserModel} = require('../model/User.model');
const bcrypt=require('bcrypt');
const jwt=require("jsonwebtoken");
const {auth} = require('../middleware/auth.middleware');
const user=express.Router();

// Get all users
user.get('/', auth, async (req, res) => {
    try {
        const users = await UserModel.find({}, '-password'); // exclude passwords
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send({"error": "Failed to fetch users"});
    }
});

// login
user.post('/login',async(req,res)=>{
    try {
        const user=await UserModel.findOne({email:req.body.email});
        bcrypt.compare(req.body.password,user.password,(err,result)=>{
            if(result){
                const token=jwt.sign({userId: user._id, role: user.role},'innorik');
                res.status(200).send({"success":"User login successful","token":token, user: { id: user._id, name: user.name, role: user.role }});
            }else{
                res.status(401).send({"error":"wrong password"});
            }
        })
    } catch (error) {
        res.status(501).send({"failed":"user does not exist"});
    }
});

// register
user.post('/register',async(req,res)=>{
    try {
        const user=await UserModel.findOne({email:req.body.email});
        if(user){
            res.status(200).send({"error":"user is already registered"});
        }else{
            bcrypt.hash(req.body.password,5,async(err,hash)=>{
            if(hash){
                const role = req.body.role || 'Member';
                const user=new UserModel({name:req.body.name,email:req.body.email,password:hash, role});
                await user.save();
                res.status(201).send({"Success":"User create successful"});
            }else{
                res.status(501).send({"error":"failed to hash the password"});
            }
        })
    }
    } catch (error) {
        res.status(501).send({"error":"failed to create the user"});
    }
});



module.exports={user};