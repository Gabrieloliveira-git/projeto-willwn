
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const userRoutes = require('./src/routes/users');
const problemRoutes = require('./src/routes/problems');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/users', userRoutes);
app.use('/problems', problemRoutes);

app.get('/', (req,res)=>{
res.json({message:"API Matemática funcionando"});
});

app.use((err,req,res,next)=>{
console.error(err);
res.status(500).json({error:"Erro interno do servidor"});
});

app.listen(3000,()=>{
console.log("Servidor rodando na porta 3000");
});
