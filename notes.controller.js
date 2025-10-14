const chalk = require("chalk");
const Note = require("./models/note");

async function addNote(title, owner) {
  await Note.create({ title, owner });
  console.log(chalk.bgGreen("Notes was added"));
}

async function getNotes() {
  const notes = await Note.find();
  return notes;
}

async function removeNote(id, owner) {
  const removedNote = await Note.findOneAndDelete({ _id: id, owner }).exec();
  if (removedNote.matchedCount === 0) {
    throw new Error("No note to remove");
  }
  console.log(
    "Note",
    chalk.green(id),
    chalk.blue(removedNote.title),
    "is removed"
  );
}

const editNote = async (id, newNote, owner) => {
  const result = await Note.updateOne({ _id: id, owner }, newNote);
  console.log(result);
  if (result.matchedCount === 0) {
    throw new Error("No note to edit");
  }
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
