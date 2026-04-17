import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";

export const addToCart = async (req, res) => {
    try {

        const userId = req.user._id;

        const product = await productModel.findOne({ _id: req.body.productId, isDeleted: false });

        if (!product) return res.status(400).json({ success: false, message: "not found..." });

        const price = product.price;

        let cart = await cartModel.findOne({ userId });

        if (!cart) {
            cart = await cartModel.create({
                userId,
                items: [{
                    productId: req.body.productId,
                    quantity: req.body.quantity || 1
                }],
                totalAmount: price * (req.body.quantity || 1)
            })
        } else {
            let cartItem = cart.items.find(
                (item) => item.productId.toString() === req.body.productId
            );
            if (!cartItem) {
                cart = await cartModel.findOneAndUpdate(
                    { userId: userId },
                    {
                        $push: {
                            items: {
                                productId: req.body.productId,
                                quantity: req.body.quantity || 1
                            }
                        },
                        $inc: {
                            totalAmount: price * (req.body.quantity || 1)
                        }
                    },
                    {
                        new: true
                    }
                )
            } else {
                cart = await cartModel.findOneAndUpdate(
                    { userId, "items.productId": req.body.productId },
                    {
                        $inc: {
                            totalAmount: price * (req.body.quantity || 1),
                            "items.$.quantity": req.body.quantity || 1
                        }
                    },
                    { new: true }
                );
            };
        }
        cart = await cartModel.findOne({ userId }).populate({
            path: "items.productId",
            select: "productName price productImage",
        });

        return res.status(200).json({ success: true, message: "Successfully added...", cart });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const getCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const cart = await cartModel.findOne({ userId }).populate({
            path: "items.productId",
            select: "productName price productImage",
        });

        return res.status(200).json({ success: true, message: "your cart...", cart });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const removeCartItem = async (req, res) => {
    try {

        const userId = req.user._id;
        const { productId } = req.query;

        let cart = await cartModel.findOne({ userId }).populate({
            path: "items.productId",
            select: "productName price productImage",
        });

        if (!cart) return res.status(404).json({ success: false, message: "not found..." });
        else {
            let removeItem = cart.items.find(item => item.productId._id.toString() == productId);
            if (!removeItem) return res.status(404).json({ success: false, message: "not found..." });
            let removeAmount = removeItem.quantity * removeItem.productId.price;

            cart = await cartModel.findOneAndUpdate(
                { userId },
                {
                    $inc: { totalAmount: -removeAmount },
                    $pull: { items: removeItem }
                },
                { new: true }
            )
        }

        return res.status(200).json({ success: true, message: "Successfully removed...", cart });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};