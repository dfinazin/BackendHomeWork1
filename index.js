require("dotenv").config();

const express = require("express");
const chalk = require("chalk");
const {
  addNote,
  getNotes,
  removeNote,
  editNote,
} = require("./notes.controller");
const { addUser, loginUser } = require("./user.controller");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const auth = require("./middlewares/auth");

const path = require("path");
const e = require("express");

const PORT = 3000;

const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.static(path.resolve(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/login", async (req, res) => {
  res.render("login", {
    title: "Express App",
    error: undefined,
  });
});

app.post("/login", async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);
    res.cookie("token", token, { httpOnly: true });
    res.redirect("/");
  } catch (error) {
    res.render("login", {
      title: "Express App",
      error: error.message,
    });
  }
});

app.get("/register", async (req, res) => {
  res.render("register", {
    title: "Express App",
    error: undefined,
  });
});

app.post("/register", async (req, res) => {
  try {
    await addUser(req.body.email, req.body.password);
    res.redirect("/login");
  } catch (error) {
    if (error.code === 11000) {
      console.log(error);
      res.render("register", {
        title: "Express App",
        error: "Email is already registered",
      });
      return;
    }
    console.log(error);
    res.render("register", {
      title: "Express App",
      error: error.message,
    });
  }
});

app.get("/logout", (req, res) => {
  res.cookie("token", "", { httpOnly: true });
  res.redirect("/login");
});

app.use(auth);

app.get("/", async (req, res) => {
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    userEmail: req.user.email,
    alert: null,
    error: false,
  });
});

app.post("/", async (req, res) => {
  try {
    await addNote(req.body.title, req.user.email);
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      userEmail: req.user.email,
      alert: "created",
      error: false,
    });
  } catch (error) {
    console.log(error);
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      userEmail: req.user.email,
      alert: null,
      error: true,
    });
  }
});

app.delete("/:id", async (req, res) => {
  try {
    await removeNote(req.params.id);
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      userEmail: req.user.email,
      alert: null,
      error: false,
    });
  } catch (error) {
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      userEmail: req.user.email,
      alert: null,
      error: error.message,
    });
  }
});

app.put("/:id", async (req, res) => {
  try {
    await editNote(req.params.id, req.body);
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      userEmail: req.user.email,
      alert: "edited",
      error: false,
    });
  } catch (error) {
    res.render("index", {
      title: "Express App",
      notes: await getNotes(),
      userEmail: req.user.email,
      alert: "edited",
      error: error.message,
    });
  }
});

const mongoURI = process.env.MONGODB_URI;
mongoose
  .connect(mongoURI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        chalk.blue("Serwer has been started on PORT:"),
        chalk.green(PORT),
        chalk.blue("...")
      );
    });
  })
  .catch((err) => console.error("MongoDB connection error:", err));
