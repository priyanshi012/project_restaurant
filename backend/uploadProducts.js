const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Connected to Database"))
.catch((err) => console.log(err));

// Define product schema
const productSchema = mongoose.Schema({
  name: String,
  category: String,
  image: String,
  price: String,
  description: String,
});

const productModel = mongoose.model("product", productSchema);

// List of products to upload
const products = [
  {
    name: "Strawberry",
    category: "Fruit",
    image: "https://i.imgur.com/Strawberry.jpg",
    price: "100",
    description: "Fresh and juicy strawberry",
  },
  {
    name: "Tomato",
    category: "Vegetable",
    image: "https://i.imgur.com/Tomato.jpg",
    price: "50",
    description: "Fresh organic tomato",
  },
  {
    name: "Carrot",
    category: "Vegetable",
    image: "https://i.imgur.com/Carrot.jpg",
    price: "40",
    description: "Crunchy fresh carrots",
  },
  {
    name: "Apple",
    category: "Fruit",
    image: "https://i.imgur.com/Apple.jpg",
    price: "120",
    description: "Sweet red apple",
  },
  {
    name: "Banana",
    category: "Fruit",
    image: "https://i.imgur.com/Banana.jpg",
    price: "60",
    description: "Fresh yellow banana",
  },
  // Add more products here as needed
];

// Upload products to database
async function uploadProducts() {
  try {
    for (const product of products) {
      const data = new productModel(product);
      await data.save();
      console.log(`Uploaded: ${product.name} -> Product uploaded successfully`);
    }
  } catch (err) {
    console.log("Error uploading products:", err);
  } finally {
    mongoose.connection.close();
  }
}

uploadProducts();
