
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
const listCollection = db.collection("lists_private");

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

    const actions = document.createElement("div");
    actions.className = "actions";

    // Bearbeiten
    const edit = document.createElement("button");
    edit.textContent = "B";
    edit.className = "delete";

    edit.addEventListener("click", () => {
      document.getElementById("title").value = item.title;
      editId = doc.id;
      document.getElementById("addBtn").textContent = "✓";
    });

    // Löschen
    const del = document.createElement("button");
    del.textContent = "×";
    del.className = "delete";

    del.addEventListener("click", () => {
      if (confirm("Eintrag löschen?")) {
        listCollection.doc(doc.id).delete();
      }
    });

    actions.appendChild(edit);
    actions.appendChild(del);

    div.appendChild(actions);
    container.appendChild(div);
  });
}

listCollection.onSnapshot(render);
