require('dotenv').config();
const express=require('express'); const cors=require('cors');
const app=express(); app.use(cors()); app.use(express.json());
app.get('/api/health',(req,res)=>res.json({status:'ok',project:"Cloud-Based Student Project Submission Portal"}));
app.get('/',(req,res)=>res.send('API starter running. See README for next steps.'));
const port=process.env.PORT||3000; app.listen(port,()=>console.log(`Server listening on ${port}`));
