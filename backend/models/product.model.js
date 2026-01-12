import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        image: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true, // Adaugă createdAt și updatedAt automat
    }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
