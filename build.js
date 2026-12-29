const fs = require("fs");
const dayjs = require("dayjs");
const total = require("./bill");
const shop = process.env.SHOP_NAME || "My Shop";
const date = dayjs().format("DD-MM-YYYY");
const bill = total(100, 100);
const page = `<h1>${shop}</h1>
<p>Date: ${date}</p>
<p>Total bill: Rs ${bill}</p>`;
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", page);
console.log("Build done for " + shop);

