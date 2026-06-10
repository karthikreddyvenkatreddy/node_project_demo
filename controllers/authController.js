// module.exports.login = (req,res,next)=>{
//     // console.log(req);
//     try{
//         throw new Error("some problem");

//         res.status(200).json({
//             user:"dummy",
//             id:"12",
//             data:req.body
//         });

//     }

//     catch(error){
//         next(error);
//     }

// }
// module.exports.signup = (req,res)=>{
//     res.status(200).json({
//         user:"dummy created",
//         id:"123"
//     });

// }



let pool = require("./../db");
let bcrypt = require("bcrypt");
let jsonwebtoken = require("jsonwebtoken");
module.exports.signup = async (req,res,next)=>{
    try{
        let user = req.body;
        let db_user = await pool.query("select 1 from users where email = ?",[user.email]);
        db_user = db_user[0];
        if(db_user.length>0){
            throw new Error("user already exists");
        }
        let hash_pass = await bcrypt.hash(user.password,10);
        db_user = await pool.query("insert into users (name,email,password) values (?,?,?)",[user.name,user.email,hash_pass]);
        res.json({
            // data:db_user
            status:"user created"
        }
        );
    }
    catch(err){
        next(err)
    }
}

module.exports.login = async (req,res,next)=>{
    try{
        let user = req.body;
        let db_user =await  pool.query("select email,password from users where email = ?",[user.email]);
        db_user = db_user[0];
        if(db_user.length==0){
            throw new Error("user doesnot exists")
        }
        let exUser = db_user[0];
        let same = await bcrypt.compare(user.password,exUser.password);
        if(!same) throw new Error("invalid credentials");
        let token = jsonwebtoken.sign(
            {email:exUser.email},
            process.env.JWT_SECRET,
            {
                expiresIn:"1h"
            }
        )
         res.json({
            token:token           
        }
        );
    }
    catch(err){
        next(err);
    }
}