const express = require("express");
const chalk = require("chalk");
const {
  addNote,
  getNotes,
  removeNote,
  editNote,
} = require("./notes.controller");
const path = require("path");

const PORT = 3000;

const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.static(path.resolve(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", async (req, res) => {
  //res.sendFile(path.join(basePath, "index.html"));
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: null,
  });
});

app.post("/", async (req, res) => {
  await addNote(req.body.title);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: "created",
  });
});

app.delete("/:id", async (req, res) => {
  await removeNote(req.params.id);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: null,
  });
});

app.put("/:id", async (req, res) => {
  console.log("put:", req.params.id, req.body, typeof req.body, req.body.title);
  await editNote(req.params.id, req.body);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: "edited",
  });
});

app.listen(PORT, () => {
  console.log(
    chalk.blue("Serwer has been started on PORT:"),
    chalk.green(PORT),
    chalk.blue("...")
  );
});
