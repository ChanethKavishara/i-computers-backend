import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function createProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json(
            {
                message : "unauthorize access.you need to be admin to create product"
            }
        )
        return
    }

    try{

        const existingProduct = await Product.findOne({
            productId : req.body.productId
        })

        if(existingProduct != null){
            res.status(400).json({
                message : "product with this productId already exists"
            })
            return
        }

    }catch(e){
        res.status(500).json({
            message : "error creating producrt"
        })
    }

    const newProduct = new Product({
        productId : req.body.productId,
        name : req.body.name,
        altName : req.body.altName,
        price : req.body.price,
        lablelledPrice : req.body.lablelledPrice,
        description : req.body.description,
        images : req.body.images,
        brand : req.body.brand,
        model : req.body.model,
        category : req.body.category,
        isAVailable : req.body.isAVailable,
        stock : req.body.stock
    })

    await newProduct.save()

    res.status(201).json(
        {
            message : "product created successfully"
        }
    )
}

export async function getAllProducts(req,res){
    try{
        if(isAdmin(req)){
            const products = await Product.find();
            res.json(products)

        }else{
            const products = await Product.find(
                {
                    isAvailable : true
                }
            );
            res.json(products)
        }

    }catch(e){
        res.status(500).json(
            {
                message : "Error fetching products"
            }
        )
    }
}

export async function deleteProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "unauthorize access.you need to be admin to delete product"
        });
        return;
    }
    try{

        await Product.deleteOne(
            {
                productId : req.params.productId 
           }
        )
        res.json(
            {
                message : "product deleted successfully"
            }
        )

    }catch(e){
        res.status(500).json(
            {
                message : "error deleting product"
            }
        )
    }

}

export async function updateProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "unauthorize access.Admin only"
        });
        return;
    }

    try{

        await Product.updateOne(
            {
                productId : req.params.productId

            },
            {
                
                name : req.body.name,
                altName : req.body.altName,
                price : req.body.price,
                lablelledPrice : req.body.lablelledPrice,
                description : req.body.description,
                images : req.body.images,
                brand : req.body.brand,
                model : req.body.model,
                category : req.body.category,
                isAVailable : req.body.isAVailable,
                stock : req.body.stock

            }
        )
        res.json(
            {
                message : "product update successfully"
            }
        )

    }catch(e){

        res.status(500).json(
            {
                message : "error updating product"
            }
        )

    }
}

export async function getProductById(req,res) {

    const product = await Product.findOne({
        productId : req.params.productId
    });

    if(product == null){
        res.status(404).json(
            {
                message : "product not found"
            }
        )
    }else{
        if(product.isAVailable){
            res.json(product)
        }else{
            if(isAdmin(req)){
                res.json(product)
            }else{
                res.status(403).json(
                    {
                        message : "access denied.Admin only"
                    }
                )

            }
        }
    }

    
}