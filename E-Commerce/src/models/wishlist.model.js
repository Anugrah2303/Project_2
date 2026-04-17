import mongoose, { Schema } from "mongoose";

const wishListSchema = Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'products',
                required: true
            }
        }
    ]
});

const wishListModel = mongoose.model('wishlists', wishListSchema);

export default wishListModel;