const express = require("express");
const app = express();

app.use(express.json());

let orders = [];

app.post("/", (req, res) => {
  orders.push(req.body);
  console.log("Order placed:", req.body);
  res.send("Order placed");
});

app.get("/", (req, res) => {
  res.json(orders);
});

app.listen(3003, () => {
  console.log("Order Service running on 3003");
});