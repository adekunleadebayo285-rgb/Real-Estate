const express = require('express');
const app = express();
const dotenv = require('dotenv')
dotenv.config();
const cors = require('cors');
app.use(cors());
const port = process.env.PORT
console.log(process.env.MONGO_URL)
app.use(express.json());
app.use(cors());

const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("Connected to MongoDB");
  }).catch((err) => {
    console.log(err);
  })

const postRoutes = require('./Route/propertyRoutes');
app.use('/', postRoutes);

app.listen(port, () => {
  console.log("listening");
});