
const firebaseConfig = {
  apiKey: "AIzaSyAZ-_7KekhRyOrCqzdK1-4JOwlqtIrAeuQ",
  authDomain: "liste-j.firebaseapp.com",
  projectId: "liste-j",
  storageBucket: "liste-j.firebasestorage.app",
  messagingSenderId: "950349344673",
  appId: "1:950349344673:web:707c157b50e02592ea65e0"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

// Eigene Collection nur für Schwätzle
const listCollection = db.collection("lists_schwatz");

let editId = null;

function addItem() {
  const title = document.getElementById("title").value.trim();

  if (!title) return;

  const data = { title };

  if (editId) {
    listCollection.doc(editId).update(data);
    editId = null;
    document.getElementById("addBtn").textContent = "+";
  } else {
    listCollection.add(data);
  }

  document.getElementById("title").value = "";
}

document.getElementById("addBtn").addEventListener("click", addItem);

function render(snapshot) {
  const container = document.getElementById("lists");
  container.innerHTML = "";

  snapshot.forEach(doc => {
    const item = doc.data();

    const div = document.createElement("div");
    div.className = "item";

    const span = document.createElement("span");
    span.textContent = item.title;

    div.appendChild(span);

    // ACTIONS
    const actions = document.createElement("div");
    actions.className = "actions";

    // BEARBEITEN
    const edit = document.createElement("button");
    edit.textContent = "B";
    edit.className = "delete";

    edit.addEventListener("click", () => {
      document.getElementById("title").value = item.title;
      editId = doc.id;
      document.getElementById("addBtn").textContent = "✓";
    });

    // KOMMENTAR BUTTON
    const noteBtn = document.createElement("button");
    noteBtn.textContent = "K";
    noteBtn.className = "noteBtn";

    if (item.note && item.note.trim() !== "") {
      noteBtn.classList.add("active");
    }

    // KOMMENTARFELD
    const noteBox = document.createElement("div");
    noteBox.className = "noteBox";
    noteBox.style.display = "none";

    const noteInput = document.createElement("textarea");
    noteInput.placeholder = "Voilà Kommentar...";
    noteInput.value = item.note || "";
    noteInput.rows = 2;

    noteBox.appendChild(noteInput);

    noteBtn.addEventListener("click", () => {
      noteBox.style.display =
        noteBox.style.display === "none" ? "block" : "none";
    });

    // KOMMENTAR SPEICHERN
    noteInput.addEventListener("change", () => {
      listCollection.doc(doc.id).update({
        note: noteInput.value
      });

      if (noteInput.value.trim() !== "") {
        noteBtn.classList.add("active");
      } else {
        noteBtn.classList.remove("active");
      }
    });

    // LÖSCHEN
    const del = document.createElement("button");
    del.textContent = "×";
    del.className = "delete";

    del.addEventListener("click", () => {
      if (confirm("Eintrag löschen?")) {
        listCollection.doc(doc.id).delete();
      }
    });

    actions.appendChild(noteBtn);
    actions.appendChild(edit);
    actions.appendChild(del);

    div.appendChild(actions);
    div.appendChild(noteBox);

    container.appendChild(div);
  });
}

listCollection.onSnapshot(render);
