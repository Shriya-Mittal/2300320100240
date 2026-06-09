const express=require('express');
const connectDB=require('./db/db');
const app=express();

connectDB();
app.use(express.json());

app.use('/api/users',require('./routes/userRoutes'));
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});

