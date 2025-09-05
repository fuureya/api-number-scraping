const express = require("express");
require("dotenv").config(); // load .env
const routes = require("./routes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // supaya bisa baca form data juga

// pakai route dari folder routes
app.use("/api", routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
