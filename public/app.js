document.addEventListener("click", (event) => {
  const id = event.target?.dataset?.id;
  const title = event.target?.dataset?.title;

  switch (event.target.dataset.type) {
    case "remove":
      remove(id).then(() => {
        event.target.closest("li").remove();
      });
      break;
    case "edit":
      newTitle = prompt("Введите новое название", title);
      editNote(id, title, newTitle).then(() => {
        event.target.closest("li").innerHTML = event.target
          .closest("li")
          .innerHTML.replaceAll(event.target.dataset.title, newTitle);
      });
      break;
    default:
      break;
  }

  /*  if (event.target.dataset.type === "remove") {
    const id = event.target.dataset.id;
    remove(id).then(() => {
      event.target.closest("li").remove();
    });
  }*/
});

const remove = async (id) => {
  await fetch(`/${id}`, { method: "DELETE" });
};

const editNote = async (id, title, newTitle) => {
  if (newTitle && newTitle !== title) {
    await fetch(`/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle,
      }),
    });
    console.log("id", id, title, newTitle);
  }
};
