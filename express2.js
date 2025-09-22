const express=require('express')

const app=express()
const PORT=8080

app.use(express.json())

app.get('/tshirt',(req,res)=>{
    res.status(200).send({
        tshirt:'👕',
        size:'large'
    })
})

app.post('/tshirt/:id', (req, res) => {
  const { id } = req.params;
  const { logo } = req.body;

  if (!logo) {
    return res.status(400).send('we need a logo');
  }

  res.send(`tshirt with 👕 your ${logo} and ID ${id}`);
});


app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`)
})