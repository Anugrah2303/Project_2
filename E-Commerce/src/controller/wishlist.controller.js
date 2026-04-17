import productModel from "../models/product.model.js";
import wishListModel from "../models/wishlist.model.js";

export const toggleWishListProduct = async (req, res) => {
    try {

        const userId = req.user._id;

        let wishList = await wishListModel.findOne({ userId });
        let message = '';

        const { productId } = req.body;

        if (!productId) return res.status(400).json({ success: false, message: "productId is required" });

        if (!wishList) {
            wishList = await wishListModel.create({
                userId,
                items: [{
                    productId: req.body.productId
                }]
            })
            message = 'successfully created...'
        } else {
            let wishListItem = wishList.items.find(
                (elem) => elem.productId?.toString() == req.body.productId
            );

            if (!wishListItem) {
                wishList = await wishListModel.findOneAndUpdate(
                    { userId },
                    {
                        $push: {
                            items: { productId: req.body.productId }
                        }
                    },
                    { returnDocument: 'after' }
                )
                message = 'successfully added...'
            }
            else {
                wishList = await wishListModel.findOneAndUpdate(
                    { userId },
                    {
                        $pull: {
                            items: { productId: req.body.productId }
                        }
                    },
                    { returnDocument: 'after' }
                )
                message = 'successfully removed...'
            }
        }
        wishList = await wishListModel.findOne({ userId }).populate({
            path: 'items.productId',
            select: 'productName price productImage'
        });
        return res.status(200).json({ success: true, message, wishList });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const fetchWishList = async (req, res) => {
    try {

        const wishList = await wishListModel.findOne({ userId: req.user._id }).populate({
            path: 'items.productId',
            select: 'productName price productImage'
        });

        if(!wishList) return res.status(404).json({ success: false, message: 'not found...' });

        return res.status(200).json({ success: true, message: 'your wishList...', wishList });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};