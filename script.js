const createBtn = document.querySelector("#createBtn");
const notesBox = document.querySelector("#notesBox");


// page load pe purane notes lana
window.onload = () => {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.forEach(noteText => {
        addNote(noteText);
    });
};


// note banane ka function
function addNote(text = "Write here...") {

    let note = document.createElement("p");

    note.className =
    "note bg-amber-50 text-black font-semibold rounded-xl h-40 relative overflow-hidden p-2";

    note.contentEditable = "true";

    note.innerHTML = `
        ${text}
        <img src="DEL.png" class="delete size-8 absolute bottom-2 right-2 cursor-pointer">
    `;

    notesBox.appendChild(note);


    // text change save karna
    note.addEventListener("input", saveNotes);
}


// create button
createBtn.addEventListener("click", () => {
    addNote();
    saveNotes();
});


// delete
notesBox.addEventListener("click", (e)=>{

    if(e.target.classList.contains("delete")){
        e.target.parentElement.remove();
        saveNotes();
    }

});


// localStorage me save
function saveNotes(){

    let notes = [];

    document.querySelectorAll(".note").forEach(note => {

        let text = note.innerText.replace("delete","");

        notes.push(text);

    });


    localStorage.setItem("notes", JSON.stringify(notes));

}