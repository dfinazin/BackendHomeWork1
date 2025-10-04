const fs = require("fs/promises");
const path = require("path");
const chalk = require("chalk");

const notesPath = path.join(__dirname, "db.json");

async function addNote(title) {
  const notes = await getNotes();

  const note = {
    title,
    id: Date.now().toString(),
  };
  notes.push(note);
  await fs.writeFile(notesPath, JSON.stringify(notes));
  console.log(chalk.bgGreen("Notes was added"));
}

async function getNotes() {
  const notes = await fs.readFile(notesPath, { encoding: "utf-8" });
  return Array.isArray(JSON.parse(notes)) ? JSON.parse(notes) : [];
}

async function printNotes() {
  const notes = await getNotes();
  console.log(chalk.bgBlue("Here is the list of notes:"));
  notes.forEach((note) => {
    console.log(chalk.green(note.id), chalk.blue(note.title));
  });
}

async function removeNote(id) {
  const notes = await getNotes();
  const removedNote = notes.find((note) => note.id === id);
  const newNotes = notes.filter((note) => note.id !== id);
  await fs.writeFile(notesPath, JSON.stringify(newNotes));
  console.log(
    "Note",
    chalk.green(removedNote.id),
    chalk.blue(removedNote.title),
    "is removed"
  );
}

async function editNote(id, title) {
  const notes = await getNotes();
  const editedNote = notes.find((note) => note.id === id);
  const newNotes = notes.map((note) =>
    note.id === id ? { ...note, title: title } : note
  );
  await fs.writeFile(notesPath, JSON.stringify(newNotes));
  console.log(
    "Note",
    chalk.green(editedNote.id),
    chalk.blue(editedNote.title),
    "is replaced by",
    chalk.green(id),
    chalk.blue(title)
  );
}

module.exports = {
  addNote,
  printNotes,
  removeNote,
  editNote,
};
