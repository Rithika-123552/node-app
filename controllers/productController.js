import productModel from "../models/productModel.js";
import mongoose from "mongoose"; // Import mongoose here

const showProducts=async(req,res)=>{
    // Log the connection state when the function is called
    console.log('Mongoose connection readyState:', mongoose.connection.readyState);
    // readyState values: 0 = disconnected; 1 = connected; 2 = connecting; 3 = disconnecting

    const products=await productModel.find()
    res.render("products/index",{products})
}
const addProductForm=(req,res)=>{
    res.render("products/add")
}
const addProduct=async(req,res)=>{
    await productModel.create(req.body)
    res.redirect("/admin/products") // Redirect to the products page after adding a product

}
const deleteProduct=async(req,res)=>{
    const id=req.params.id
    await productModel.findByIdAndDelete(id)
    res.redirect("/admin/products")
}
const editProduct=async(req,res)=>{
    const id=req.params.id
    const product=await productModel.findById(id)
    res.render("products/edit",{product})
} 
const updateProduct=async(req,res)=>{
    const id=req.params.id
    await productModel.findByIdAndUpdate(id,req.body)
    res.redirect("/admin/products")
}
export {showProducts,addProductForm,addProduct,deleteProduct,editProduct,updateProduct}