const jwt=require('jsonwebtoken');

const auth=(req,res,next)=>{
    const token=req.headers.authorization;
    if(token){
        try {
            const decode=jwt.verify(token.split(' ')[1],'innorik');
            if(decode){
                req.userId = decode.userId;
                req.userRole = decode.role;
                next();
            }else{
                res.status(401).send({"error":"invalid token"});
            }
        } catch(err) {
            res.status(401).send({"error":"invalid token"});
        }
    }else{
        res.status(401).send({"failed":"please login!"});
    };
};

module.exports={auth};