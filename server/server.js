const express=require('express')
const cors=require('cors')
const helmet=require('helmet')
const mongoose=require('mongoose')
const authRoutes=require('./routes/authRoutes')
const transactionRoutes = require("./routes/transactionRoutes");
const reportRoutes = require("./routes/reportRoutes");
const closingRoutes = require("./routes/closingRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
require('dotenv').config();
const app=express()

app.use(cors())

app.use(helmet())
app.use(express.json())
app.use('/api/auth',authRoutes)
app.use("/api/transactions", transactionRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/closing", closingRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.get('/',(req,res)=>{
    res.json({message: 'Hello, World!'})
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Connected to MongoDB');
})  
.catch((err)=>{
    console.error('Error connecting to MongoDB:', err);
});
