import subCategoryModel from "../models/subCategory.model.js";

export const addSubCategory = async (req, res) => {
    try {

        const subCategory = await subCategoryModel.findOne({ subCategoryName: req.body.subCategoryName, isDeleted: false });

        if (subCategory) return res.status(400).json({ success: false, message: "already exist..." });

        const newSubCategory = await subCategoryModel.create({ ...req.body })

        return res.status(200).json({ success: true, message: "Successfully added...", newSubCategory });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const fetchSubCategory = async (req, res) => {
    try {

        const { id } = req.query;
        let filterSubCat = {};

        if (id) {
            filterSubCat = await subCategoryModel.findOne({ _id: id, isDeleted: false });
            if (!filterSubCat) return res.status(404).json({ success: false, message: "not found..." });
        }
        else filterSubCat = await subCategoryModel.find({ isDeleted: false });

        return res.status(200).json({ success: true, message: "all sub Category...", filterSubCat });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const updateSubCategory = async (req, res) => {
    try {

        const { id } = req.params;

        const subCategory = await subCategoryModel.findOne({ _id: id, isDeleted: false });

        if (!subCategory) return res.status(404).json({ success: false, message: "not found..." });

        const newSubCategory = await subCategoryModel.findByIdAndUpdate(id, { ...req.body }, { returnDocument: 'after' });

        return res.status(200).json({ success: true, message: "Success updated...", newSubCategory });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const deleteSubCategory = async (req, res) => {
    try {

        const { id } = req.params;

        const subCategory = await subCategoryModel.findOne({ _id: id, isDeleted: false });

        if (!subCategory) return res.status(404).json({ success: false, message: "not found..." });

        const deleteSubCategory = await subCategoryModel.findByIdAndUpdate(id, { isDeleted: true }, { returnDocument: 'after' });

        return res.status(200).json({ success: true, message: "Successfully deleted...", deleteSubCategory });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};