const list = document.getElementById("notes");
const filters = document.querySelectorAll("[data-filter]");
let filter = "all";
const search = document.getElementById("search");

function add(parent, tag, content) {
  const el = document.createElement(tag);
  if (content) el.textContent = content;
  parent.appendChild(el);
  return el;
}

function show(query = "") {
  const q = query.trim().toLowerCase();
  const found = NOTES.filter(n => (filter === "all" || n.image) && (n.title + " " + n.text).toLowerCase().includes(q));
  list.replaceChildren();
  if (!found.length) add(list, "p", "No notes match. Try another word.");
  for (const n of found) {
    const card = add(list, "article");
    add(card, "h2", n.title);
    const time = add(card, "time", new Date(n.date + "T00:00").toLocaleDateString(undefined, { dateStyle: "medium" }));
    time.dateTime = n.date;
    add(card, "p", n.text);
    if (n.image) {
      const img = add(card, "img");
      img.src = n.image;
      img.alt = n.title;
      img.loading = "lazy";
    }
  }
}

filters.forEach(button => button.addEventListener("click", () => {
  filter = button.dataset.filter;
  filters.forEach(b => b.setAttribute("aria-pressed", b === button));
  show(search.value);
}));

// On GitHub Pages, point "New note" at the editor for notes.js
if (location.hostname.endsWith(".github.io")) {
  const user = location.hostname.split(".")[0];
  const folder = location.pathname.split("/")[1];
  const repo = folder && !folder.includes(".") ? folder : location.hostname;
  document.getElementById("new").href = `https://github.com/${user}/${repo}/edit/main/notes.js`;
}

search.addEventListener("input", () => show(search.value));
show();
