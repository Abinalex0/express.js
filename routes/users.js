const express = require("express");
const rout = express.Router();
rout.get("/", (req, res) => {
  res.send("userlist");
});
rout.get("/new", (req, res) => {
  res.send("new user");
});

rout
  .route("/:id")
  .get((req, res) => {
    console.log(req.user);
    res.send(`Get User with ID ${req.params.id}`);
  })
  .post((req, res) => {
    res.send(`post User with ID ${req.params.id}`);
  })
  .put((req, res) => {
    res.send(`Update User with ID ${req.params.id}`);
  })
  .delete((req, res) => {
    res.send(`delete User with ID ${req.params.id}`);
  });

const users = [{ name: "loooooo" }, { name: "doooo" }];

rout.param("id", (req, res, next, id) => {
  req.user = users[id];
  next();
});

// rout.get('/:id',(req,res)=>{
// res.send(`Get User with ID ${req.params.id}`)
// })
// rout.put('/:id',(req,res)=>{
// res.send(`Update User with ID ${req.params.id}`)
// })
// rout.delete('/:id',(req,res)=>{
// res.send(`delete User with ID ${req.params.id}`)
// })
module.exports = rout;
