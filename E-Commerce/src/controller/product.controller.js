import productModel from "../models/product.model.js";
import fs from 'fs'

export const addProduct = async (req, res) => {
    try {

        const product = await productModel.findOne({ productName: req.body.productName, isDeleted: false });

        if (product) return res.status(400).json({ success: false, message: "product exist..." });

        let imageArray = [];
        if (req.files) {
            req.files.forEach(file => imageArray.push(`/Image/${file.filename}`));
        }

        const newProduct = await productModel.create({
            ...req.body,
            productImage: imageArray
        })

        return res.status(200).json({ success: true, message: "Successfully added product....", newProduct });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const updateProduct = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await productModel.findOne({ _id: id, isDeleted: false });
        if (!product) return res.status(400).json({ success: false, message: "product not found" });

        let imageArray = product.productImage

        if (req.files) {
            imageArray.forEach(img => {
                if (fs.existsSync(`public${img}`)) fs.unlinkSync(`public${img}`);
            })
            imageArray = [];
            req.files.forEach(file => imageArray.push(`/Image/${file.filename}`));
        }

        const updatedProduct = await productModel.findByIdAndUpdate(id, {
            ...req.body,
            productImage: imageArray
        }, { returnDocument: 'after' })

        return res.status(200).json({ success: true, message: "Successfully updated...", updatedProduct });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const fetchProduct = async (req, res) => {
    try {

        let { search = '', sortOrder = "asc", sortBy = 'productName' } = req.query;

        let filter = {};

        if (search) {
            filter.productName = { $regex: search, $options: 'i' };
        }

        const sortingBy = {
            [sortBy]: sortOrder == 'asc' ? 1 : -1
        };

        const products = await productModel.aggregate([

            {
                $match: {
                    isDeleted: false,
                    ...(search && { productName: { $regex: search, $options: 'i' } })
                }
            },

            {
                $lookup: {
                    from: "subcategories",          
                    localField: "subCategoryId",    
                    foreignField: "_id",            
                    as: "subCategory"
                }
            },
            { $unwind: "$subCategory" },

            // 🔗 Step 3: Join Category
            {
                $lookup: {
                    from: "categories",
                    localField: "subCategory.categoryId",
                    foreignField: "_id",
                    as: "category"
                }
            },
            { $unwind: "$category" },

            // 🔥 Step 4: Optional Filters
            {
                $match: {
                    "subCategory.isDeleted": false,
                    "category.isDeleted": false
                }
            },

            // 🎯 Step 5: Final Shape
            {
                $project: {
                    _id: 1,
                    productName: 1,
                    price: 1,
                    productImage: 1,

                    subCategory: {
                        _id: "$subCategory._id",
                        subCategoryName: "$subCategory.subCategoryName"
                    },

                    category: {
                        _id: "$category._id",
                        categoryName: "$category.categoryName"
                    }
                }
            },

            // 🔃 Step 6: Sorting (optional)
            {
                $sort: { ...sortingBy }
            }
        ]);

        if (products.length === 0) return res.status(200).json({ success: true, message: "Product not found...", Data: products });

        return res.status(200).json({ success: true, message: "all Product...", Data: products });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const deleteProduct = async (req, res) => {
    try {

        const { id } = req.params;
        if (!id) return res.status(404).json({ success: false, message: "Id not found...." });

        const product = await productModel.findOne({ _id: id, isDeleted: false });
        if (!product) return res.status(404).json({ success: false, message: "Product not found...." });

        const deleteProduct = await productModel.findByIdAndUpdate(id, { isDeleted: true }, { returnDocument: 'after' });
        console.log(deleteProduct)
        return res.status(200).json({ success: true, message: "Successfully deleted...", deleteProduct });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};