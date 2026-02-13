import express, { json } from "express";
import { connect } from "mongoose";

const app = express();
app.use(json());

// Connect MongoDB
connect("mongodb://127.0.0.1:27017/ATM")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use('/api', require('./routes/accountRoute').default);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});