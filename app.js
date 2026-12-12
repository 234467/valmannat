const GUESTS = [
  "Reynald LAMPIN",
  "Christine MAIGNANT",
  "Aurore MAMI",
  "Aurélie MORTIER",
  "Francesca GOUBAUD",
  "Isabelle CODEVELLE",
  "Grégory LONGUET",
  "Cyril BENNEVAULT",
  "Kevin MOITAL",
  "Charles-Edouard BARTHES",
  "Caroline EUGENE",
  "Séverine VILLE",
  "Stéphane KERNEIS",
  "Christophe DELAHAYE",
  "Claudia THOMAS",
  "Yann MANSAIS",
  "Valérie MARTIN"
];

function renderGuests() {
  const ul = document.getElementById("guest-list");
  const sorted = [...GUESTS].sort((a, b) =>
    a.split(" ").pop().localeCompare(b.split(" ").pop(), "fr")
  );
  sorted.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    ul.appendChild(li);
  });
}

renderGuests();
