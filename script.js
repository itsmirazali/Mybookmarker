const list = document.getElementById("notes");
const search = document.getElementById("search");

function add(parent, tag, content) {
  const el = document.createElement(tag);
  if (content) el.textContent = content;
  parent.appendChild(el);
  return el;
}

function show(query = "") {
  const q = query.trim().toLowerCase();
  const found = NOTES.filter(n => (n.title + " " + n.text).toLowerCase().includes(q));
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

search.addEventListener("input", () => show(search.value));
show();
