// import mongoose from "mongoose";
// import {loadType} from "mongoose-currency";

// const Schema=mongoose.Schema;//the Schema() method is used to define the structure of MongoDB documents


// // Will add the Currency type to the Mongoose Schema types
// loadType(mongoose);

// const dailySchema=new Schema(
//     {
//         date:String,
//         revenue : {
//         type: mongoose.Types.Currency,
//         currency: "USD",
//         get: (v) => (v / 100).toFixed(2),
//         },
//         expenses : {
//         type: mongoose.Types.Currency,
//         currency: "USD",
//         get: (v) => (v / 100).toFixed(2),
//             },
//     },
//     {toJSON:{getters:true}},
//     {toJSON:{setters:true}},
//     )


// const monthSchema=new Schema(
// {
//     month:String,
//     revenue : {
//         type: mongoose.Types.Currency,
//         currency: "USD",
//         get: (v) => (v / 100).toFixed(2),
//         },
//     expenses : {
//         type: mongoose.Types.Currency,
//         currency: "USD",
//         get: (v) => (v / 100).toFixed(2),
//         },
//     operationalExpenses : {
//         type: mongoose.Types.Currency,
//         currency: "USD",
//         get: (v) => (v / 100).toFixed(2),
//         },
//     nonOperationalExpenses : {
//         type: mongoose.Types.Currency,
//         currency: "USD",
//         get: (v) => (v / 100).toFixed(2),//The get option allows you to define a custom getter function for a specific field. This function is called when you retrieve the value of that field from a document.
//         },
// },
// {toJSON:{setters:true}},
// {toJSON:{getters:true}}//when you call toJSON() on a document, any getters defined for fields (such as computed properties) will be invoked.
// )

// // Define a schema 
// const KPISchema=new Schema(//key performers indicator schema
// {
// totalProfit : {
//       type: mongoose.Types.Currency,//is a custom schema type specifically designed for handling monetary values. It’s commonly used to store prices or financial amounts in a consistent format.
//       currency: "USD",
//       get: (v) => (v / 100).toFixed(2),//currency multiplies it by 100 so we need to divide by 100 to get the original value
   
// },
 
// totalRevenue : {

//     type: mongoose.Types.Currency,
//     currency: "USD",
//     get: (v) => (v / 100).toFixed(2),
// },

// totalExpenses : {
//     type: mongoose.Types.Currency,
//     currency: "USD",
//     get: (v) => (v / 100).toFixed(2),
//     },

//     expenseByCategory : {
//         type : Map,//the way mongoose define object is using something called map
//         of : {
//             type: mongoose.Types.Currency,
//             currency: "USD",
//             get: (v) => (v / 100).toFixed(2),
//         }
//     },

//     monthlyData:[monthSchema],
//     dailyData:[dailySchema],
    
// },
// {toJSON:{setters:true}},
// {timestamps:true,toJSON:{getters:true}}//timeStamp will give use when this particular object was created and when it was updated

// );

// const KPI=mongoose.model("KPI",KPISchema);//The mongoose.model() function in Mongoose is used to create a collection within a MongoDB database it takes two arguments collection name and the schema

// export default KPI;

import mongoose from "mongoose";
import { loadType } from "mongoose-currency";

const Schema = mongoose.Schema;
loadType(mongoose);

const daySchema = new Schema(
  {
    date: String,
    revenue: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    expenses: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
  },
  { toJSON: { getters: true } }
);

const monthSchema = new Schema(
  {
    month: String,
    revenue: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    expenses: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    operationalExpenses: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    nonOperationalExpenses: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
  },
  { toJSON: { getters: true } }
);

const KPISchema = new Schema(
  {
    totalProfit: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    totalRevenue: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    totalExpenses: {
      type: mongoose.Types.Currency,
      currency: "USD",
      get: (v) => (v / 100).toFixed(2),
    },
    expensesByCategory: {
      type: Map,
      of: {
        type: mongoose.Types.Currency,
        currency: "USD",
        get: (v) => (v / 100).toFixed(2),
      },
    },
    monthlyData: [monthSchema],
    dailyData: [daySchema],
  },
  { timestamps: true, toJSON: { getters: true } }
);

const KPI = mongoose.model("KPI", KPISchema);

export default KPI;