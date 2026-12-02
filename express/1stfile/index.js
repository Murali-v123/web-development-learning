import express from "express";
const app = express();
const port = 3000;

app.use(express.static("public"));
//http://localhost:3000/file.txt-to get static file txt


app.get("/blog/:slug", (req, res) => {
  console.log(req.params);//{ slug: 'intro-bhaii' }http://localhost:3000/blog/intro-bhaii
  console.log(req.query);//{ mode: 'dark', ln: 'in' }
  res.send(`hello ${req.params.slug}`);
});

app.get("/", (req, res) => {
  res.send("Hellloo");
});

app.listen(port, () => {
  console.log(`listening on ${port}`);
});
