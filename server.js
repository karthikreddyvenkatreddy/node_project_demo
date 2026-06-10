let app = require("./app.js")
let dotenv = require("dotenv");
dotenv.config()
let PORT_NUM = process.env.PORT

app.listen(3001,"localhost",(err)=>{
    if(err){
        console.log("eroor in starting app");
    }
    else{
        console.log(`app is started at ${PORT_NUM}`)
    }

})
