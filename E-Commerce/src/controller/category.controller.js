import categoryModel from "../models/category.model.js";
import fs from 'fs'

export const addCategory = async (req, res) => {
    try {

        let category = await categoryModel.findOne({ categoryName: req.body.categoryName });

        if (category) return res.status(400).json({ success: false, message: 'category exist...' });

        let imagePath = '';

        if (req.file) imagePath = `/Image/${req.file.filename}`;

        category = await categoryModel.create({
            ...req.body,
            categoryImage: imagePath
        });

        return res.status(200).json({ success: true, message: "Successfully added category...", category });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const fetchCategory = async (req, res) => {
    try {

        const category = await categoryModel.find({ isDeleted: false }).sort({ categoryName: -1 })

        if (category.length === 0) return res.status(400).json({ success: false, message: "not found..." });

        const categories = await categoryModel.aggregate([
            {
                $match: {
                    isDeleted: false
                }
            }, {
                $lookup: {
                    from: "subcategories",
                    localField: "_id",
                    foreignField: "categoryId",
                    as: "subCategories"
                }
            }, {
                $addFields: {
                    subCategories: {
                        $filter: {
                            input: "$subCategories",
                            as: "sub",
                            cond: { $eq: ["$$sub.isDeleted", false] }
                        }
                    }
                }
            }, {
                $project: {
                    _id: 1,
                    categoryName: 1,
                    categoryImage: 1,
                    subCategories: {
                        _id: 1,
                        subCategoryName: 1
                    }
                }
            }
        ]);

        return res.status(200).json({ success: true, message: "all category", data: categories });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const updateCategory = async (req, res) => {
    try {

        const { id } = req.params;

        const category = await categoryModel.findOne({ _id: id, isDeleted: false });

        if (!category) return res.status(400).json({ success: false, message: "not found..." });

        let imagePath = category.categoryImage;

        if (req.file) {
            if (fs.existsSync(`public${imagePath}`)) {
                fs.unlinkSync(`public${imagePath}`)
            }
            imagePath = `/Image/${req.file.filename}`;
        }

        const newCategory = await categoryModel.findByIdAndUpdate(
            id,
            {
                ...req.body,
                categoryImage: imagePath
            },
            {
                returnDocument: 'after'
            }
        )

        return res.status(200).json({ success: true, message: "Success", newCategory });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const deleteCategory = async (req, res) => {
    try {

        const { id } = req.params

        let category = await categoryModel.findOne({ _id: id, isDeleted: false });

        if (!category) return res.status(400).json({ success: false, message: "Successfully not found..." });

        category = await categoryModel.findByIdAndUpdate(
            id,
            { isDeleted: true },
            { returnDocument: 'after' }
        )

        return res.status(200).json({ success: true, message: "Successfully deleted category...", category });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};