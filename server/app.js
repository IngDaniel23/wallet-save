//IMPORTS
const express = require("express");
const app = express();
const cors = require("cors");

//CONSTANTS
const PORT = process.env.PORT || 8000;

//MIDDLEWARES
app.use(express.json()); //to return files as json
app.use(cors()); //for cross origin  files

//ROUTES
app.get("/", (req, res) => {
  res.json({ message: "Wallet Save API Server", version: "1.0.0", status: "running" });
});

app.use("/auth", require("./routes/userAuth"));
app.use("/categories", require("./routes/categories"));
app.use("/transactions", require("./routes/transactions"));

//SERVER PORT
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
