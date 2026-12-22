const {ValidateToken} = require("../services/auth");

function CheckAuthenticationCookie(cookieName){
    return (req,res,next)=>{
        const tokenCookieValue = req.cookies[cookieName];
        if(!tokenCookieValue) return next();

        try {
            const userPayload = ValidateToken(tokenCookieValue);
            req.user = userPayload;
        } catch (error) {
            console.log("TOKEN ERROR:", error.message);
        }
        
        next();
    };
}

module.exports ={ CheckAuthenticationCookie};