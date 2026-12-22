const JWT = require('jsonwebtoken');
const secret = process.env.JWT_SECRET;

function CreateTokenForUser(user){
    const payload = {
        _id:user._id,
        fullname: user.fullname,
        email:user.email,
        profileImageURL:user.profileImageURL,
        role:user.role
    }
    const token = JWT.sign(payload,secret,{
        expiresIn:"1d",
    });
    return token;
}

function ValidateToken(token){
    const payload = JWT.verify(token,secret);
    return payload;
}

module.exports = {
    CreateTokenForUser,
    ValidateToken
};