import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import morgan from "morgan";
import { kpis , products,transactions } from "./data/data.js";
import KPI from "./models/KPI.js";
import KpiRoutes from "./routes/kpi.js"; //we are exporting router
import productRoutes from "./routes/product.js";
import Product from "./models/Product.js";
import transactionRoutes from "./routes/transaction.js";
import Transaction from "./models/Transaction.js";


/*CONFIGURATIONS*/
dotenv.config();
const app=express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({policy:"cross-origin"}));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:"false"}));
app.use(cors());

//ROUTES
app.use("/kpi",KpiRoutes);//Whenever a request is made to a URL that starts with /kpi, the KpiRoutes middleware will be executed.
app.use("/product",productRoutes);
app.use("/transaction",transactionRoutes);


//MOONGOOSE SETUP
const port=process.env.PORT||9000;

mongoose
   .connect(process.env.MONGO_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
   })

   .then(async()=>{
    app.listen(port,()=>console.log(`server port:${port}`))
    await mongoose.connection.db.dropDatabase();//drop the current database so that we dont have duplicate data
    KPI.insertMany(kpis);//The insertMany() function in Mongoose allows you to insert multiple documents into a collection.
    Product.insertMany(products);
    Transaction.insertMany(transactions);
   })
   .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});
