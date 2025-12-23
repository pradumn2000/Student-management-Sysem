// const express = require("express")
// const cors = require("cors")
// const mongoose = require("mongoose")
// const dotenv = require("dotenv")
// // const bodyParser = require("body-parser")
// const app = express()
// const Routes = require("./routes/route.js")

// const PORT = process.env.PORT || 5001;


// dotenv.config();

// // app.use(bodyParser.json({ limit: '10mb', extended: true }))
// // app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }))

// app.use(express.json({ limit: '10mb' }))
// app.use(cors())

// mongoose.connect(process.env.MONGO_URL, {
//         useNewUrlParser: true,
//         useUnifiedTopology: true
//     })
//     .then(console.log("Connected to MongoDB"))
//     .catch((err) => console.log("NOT CONNECTED TO NETWORK", err))
// console.log("Mongo URI:", process.env.MONGO_URI);

// app.use('/', Routes);

// app.listen(PORT, () => {
//     console.log(`Server started at port no. ${PORT}`)
// })
// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const cors = require("cors");

// dotenv.config();

// const app = express();

// // ✅ middlewares
// app.use(express.json({ limit: "10mb" }));
// app.use(cors());

// // ✅ routes
// const Routes = require("./routes/route");
// app.use("/", Routes);   // 👈 THIS WAS MISSING

// // ✅ MongoDB
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("Connected to MongoDB");
//     console.log("Mongo URI:", process.env.MONGO_URI);
//   })
//   .catch((err) => {
//     console.error("MongoDB connection failed:", err);
//   });

// // ✅ server
// const PORT = process.env.PORT || 5001;
// app.listen(PORT, () => {
//   console.log(`Server started at port no. ${PORT}`);
// });
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const Routes = require("./routes/route");

// connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log(err));

// mount routes ✅
app.use("/", Routes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server started at port no. ${PORT}`);
});
