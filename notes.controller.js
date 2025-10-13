const chalk = require("chalk");
const Note = require("./models/note");

async function addNote(title) {
  await Note.create({ title });
  console.log(chalk.bgGreen("Notes was added"));
}

async function getNotes() {
  const notes = await Note.find();
  return notes;
}

async function removeNote(id) {
  const removedNote = await Note.findOneAndDelete({ _id: id }).exec();
  console.log(
    "Note",
    chalk.green(id),
    chalk.blue(removedNote.title),
    "is removed"
  );
}

const editNote = async (id, newNote) => {
  await Note.updateOne({ _id: id }, newNote);
  console.log(
    "Note",
    chalk.green(id),
    "has been updated to",
    chalk.blue(newNote.title)
  );
};

module.exports = {
  addNote,
  removeNote,
  getNotes,
  editNote,
};
