const express = require("express");
const chalk = require("chalk");
const {
  addNote,
  getNotes,
  removeNote,
  editNote,
} = require("./notes.controller");
const mongoose = require("mongoose");
const path = require("path");

const PORT = 3000;

const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.static(path.resolve(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", async (req, res) => {
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: null,
    error: false,
  });
});

app.post("/", async (req, res) => {
  try {
    await addNote(req.body.title);
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      alert: "created",
      error: false,
    });
  } catch (error) {
    console.log(error);
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      alert: null,
      error: true,
    });
  }
});

app.delete("/:id", async (req, res) => {
  await removeNote(req.params.id);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: null,
    error: false,
  });
});

app.put("/:id", async (req, res) => {
  await editNote(req.params.id, req.body);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    alert: "edited",
    error: false,
  });
});

mongoose
  .connect("mongodb://user:mongopass@localhost:27017/testdb?authSource=admin")
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        chalk.blue("Serwer has been started on PORT:"),
        chalk.green(PORT),
        chalk.blue("...")
      );
    });
  });
