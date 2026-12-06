
const jwt= require('jsonwebtoken');
const userModel = require('../modals/user.model');
const userService = require('../services/email.services');

async function registerUser(req,res){
    const {name,email,password}=req.body;
    const user= await userModel.create({name,email,password});

    const token= jwt.sign({
        id:user._id
    },process.env.JWT_SECRET);

    res.cookie("token",token, {
        expiresIn:"3d"
    });

    res.status(201).json({
    massage: "User created successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });

  await userService.sendRegistrationEmail(user.email, user.name);
}

async function loginUser(req,res){
    const { email, password } = req.body;
    const user = await userModel.findOne({ email }).select('+password');
        
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password" 
            });
        }

        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ 
                message: "Invalid email or password" 
            });
        }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  res.cookie('token', token, {
        httpOnly: true,
        secure: false, 
        sameSite: 'lax'
    });

    return res.status(200).json({ message: "Logged in successfully", token });


}

async function logoutUser(req, res) {
    try {
        // Fixed: Bearer token is at index 1
        const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        

       
        res.clearCookie('token');
        return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

module.exports={registerUser,loginUser,logoutUser};