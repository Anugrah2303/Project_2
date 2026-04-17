import mongoose, { Schema } from "mongoose";
import { model } from "mongoose";

const cartSchema = Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'products'
            },
            quantity: {
                type: Number,
                default: 1
            }
        }
    ],
    totalAmount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
    versionKey: false
});

const cartModel = model('carts', cartSchema);
export default cartModel;