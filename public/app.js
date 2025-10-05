document.addEventListener("click", (event) => {
  const id = event.target?.dataset?.id;
  const title = event.target?.closest("li")?.querySelector(".btn-success")
    ?.dataset.title;

  switch (event.target.dataset.type) {
    case "remove":
      remove(id).then((result) => {
        if (result) {
          event.target.closest("li").remove();
        }
      });
      break;
    case "edit":
      toggleEditNote(event.target);
      break;
    case "cancel":
      toggleEditNote(event.target.closest("li").querySelector(".btn-success"));
      event.target.closest("li").querySelector("input").value = title;
      break;
    case "save":
      newTitle = event.target.closest("li").querySelector("input").value;
      editNote(id, title, newTitle).then((result) => {
        if (result) {
          toggleEditNote(event.target);
          event.target.closest("li").innerHTML = event.target
            .closest("li")
            .innerHTML.replaceAll(event.target.dataset.title, newTitle);
        }
      });
      break;
    default:
      break;
  }
});

const remove = async (id) => {
  try {
    const response = await fetch(`/${id}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error("Note is not removed");
    } else {
      return true;
    }
  } catch (error) {
    console.log(error);
  }
};

const toggleEditNote = (updateSaveButton) => {
  updateSaveButton.innerText =
    updateSaveButton.innerText === "Сохранить" ? "Обновить" : "Сохранить";
  updateSaveButton.classList.toggle("btn-primary");
  updateSaveButton.classList.toggle("btn-success");
  updateSaveButton.dataset.type =
    updateSaveButton.dataset.type === "edit" ? "save" : "edit";

  const editedLiElement = updateSaveButton.closest("li");
  const editedInputElement = editedLiElement.querySelector("input");
  editedInputElement.classList.toggle("border-0");
  editedInputElement.classList.toggle("bg-transparent");
  editedInputElement.disabled = editedInputElement.disabled ? false : true;

  const deleteCancelButton = editedLiElement.querySelector(".btn-danger");

  deleteCancelButton.innerText =
    deleteCancelButton.innerText === "Отменить" ? "×" : "Отменить";
  deleteCancelButton.dataset.type =
    deleteCancelButton.dataset.type === "remove" ? "cancel" : "remove";
};

const editNote = async (id, title, newTitle) => {
  if (newTitle && newTitle !== title) {
    try {
      const responce = await fetch(`/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
        }),
      });
      if (!responce.ok) {
        throw new Error("Note is not updated");
      } else {
        return true;
      }
    } catch (error) {
      console.log(error);
    }
  }
};
