import mongoose from "mongoose"

 export const connectDb = async () => {

    await mongoose.connect('mongodb+srv://billtomno9:Bill7648@cluster0.010h0cb.mongodb.net/blog-app')
    console.log('Db Connected')
}

