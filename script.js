const addBtn = document.getElementById("addBtn");
const notesContainer = document.querySelector(".notes-container");

addBtn.addEventListener("click", createNote);

function createNote(){

    // Create Note Box
    const note = document.createElement("div");
    note.classList.add("note");

    // Create Textarea
    const textarea = document.createElement("textarea");
    textarea.placeholder = "Write something...";

    // Create Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("deleteBtn");

    // Delete Note
    deleteBtn.addEventListener("click", function(){
        note.remove();
    });

    // Append Elements
    note.appendChild(textarea);
    note.appendChild(deleteBtn);

    notesContainer.appendChild(note);
}