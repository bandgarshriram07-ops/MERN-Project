import User from '../models/user.model.js'
import bcrypt from "bcrypt";
import Profile from "../models/profile.model.js";
import crypto from "crypto";



export const register = async  (req,res) =>{
    try{
        console.log("Request body:", req.body);

        const {name , username, email, password} = req.body || {};

        if(!name || !username || !email || !password) return res.status(400).json({ message: "All fields are required" });

        const user = await User.findOne({email});

        if(user)return res.status(400).json({message :"User already exists"} )

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new User ({
            name,
            username,
            email,
            password : hashedPassword,
        })

        await newUser.save();

        const profile = new Profile({userId : newUser._id});
            await profile.save();
        res.status(201).json({ message: "User created" });
        }catch(err){
      return res.status(500).json({message : err.message});
    }
};

export const login = async (req,res) => {
    try{
       const {email , password} = req.body || {};
       if(!email || !password){
        return res.status(400).json({message: "Email and password are required"});
       }

       const user = await User.findOne({
        email
       });
        if(!user)return res.json({message:"User does not exists"});
       const isMatch = await bcrypt.compare(password,user.password);
       if(!isMatch)return res.status(400).json({message:"Password Wrong"});

       const Token = crypto.randomBytes(32).toString("hex");
       await User.updateOne({_id : user._id},{ $set : {token : Token}});
       res.json(Token);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

 export const uploadProfilePicture = async (req,res) => {
    try{
        const {token} = req.body;
        if(!token) return res.status(400).json({message: "Token is required"});

    
        const user = await User.findOne({token});
        if(!user)return res.status(400).json({message: "User does not exists"});

        user.profilePicture = req.file.filename;
        await user.save();
        res.status(200).json({message: "Profile picture uploaded"});
    }catch(err){
        return res.status(500).json({message: err.message});
    }
}