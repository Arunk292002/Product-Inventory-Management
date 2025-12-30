const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const PORT = 3001;
const MONGOURL='mongodb://localhost:27017/productDB';

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(MONGOURL)
.then(()=>console.log("MongoDB Connected using Mongoose"))
.catch((err)=>console.log("DB Connection Error",err));

const productSchema = new mongoose.Schema({
    productCode:{type:String,required:true,unique:true},
    productName:{type:String,required:true},
    category:{type:String,required:true},
    price:{type:Number,required:true}
},{
    timestamp:true
});

const Product = mongoose.model('Product',productSchema);

app.get('/api/products',async(req,res)=>{
    try{
        const product = await Product.find();
        res.status(200).json(product);
    }
    catch(err){
        res.status(500).json({message:"Error Fetching Products",err})
    }
});

app.get('/api/products/:id',async(req,res)=>{
    try{
        const product = await Product.find(req.params.id);
        res.status(200).json(product);
    }
    catch(err){
        res.status(500).json({message:"Error Fetching Product Details",err});
    }
})

app.post('/api/products',async(req,res)=>{
    try{
        const product = await Product.create(req.body);
        res.status(201).json({message:"Product Added Successfully"});
    }
    catch(err){
        if(err.code==11000){
            res.status(409).json({message:"Product Already Exists"})
        }
        res.status(500).json({message:"Error Adding Product",err})
    }
})

app.put('/api/products/:id',async(req,res)=>{
    try{const productId = req.params.id;
    const updateProduct = await Product.findByIdAndUpdate(
        productId,req.body,{
            new:true, runValidators:true
        }
    )
    res.status(200).json({message:"Product Updated Successfully",updateProduct});
}
    catch(err){
        res.status(501).json({message:"Error Updating Product",err})
    }
})

app.delete('/api/products/:id',async(req,res)=>{
    try{
        const deleteProduct = await Product.findByIdAndDelete(req.params.id);
        if(!deleteProduct){
            res.status(409).json({message:'Product does not exist'});
        }
        res.status(201).json({message:"Product Deleted Successfully"});
    }
    catch(err){
        res.status(500).json({message:"Error Deleting Product",err})
    }
}
)

app.listen(PORT,()=>{
    console.log('Server Running....');
});