const express=require('express')
const app=express()
const PORT=3000;

app.get('/users',(req,res)=>{
    res.send('fetch all users')
})

app.post('/users',(req,res)=>{
    res.send('Post')
})
app.put('/users/:id', (req, res) => {
  res.send(`PUT: Update user with ID ${req.params.id}`);
});
app.delete('/users/:id', (req, res) => {
  res.send(`DELETE: Remove user with ID ${req.params.id}`);
});

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})