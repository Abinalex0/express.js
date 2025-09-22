const express = require("express");
const app = express();

const PORT = 3000;
app.set("view engine","ejs")

// app.use(logger)

app.get('/',logger,logger,(req,res)=>{
res.render('index',{textdasad:"world"})
  })
const userRouter=require('./routes/users')

app.use('/users',userRouter);

function logger(req,res,next){
  console.log(req.originalUrl)
  next();

}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


