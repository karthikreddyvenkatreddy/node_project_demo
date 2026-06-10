let express = require("express")
let authRouter = require("./routes/authRouter")
let app = express();

app.use(express.json());

app.use("/auth",authRouter)

app.use((err,req,res,next)=>{
     res.status(500).json({
            status:"fail",
            msg:err.message
        });
})

module.exports = app