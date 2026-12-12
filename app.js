const GUESTS = [
  "Adam MARTIN",
  "Valérie MARTIN",
  "Barack OBAMA",
  "Gary COOPER",
  "Eric CANTONA",
  "Bernadette MANNAT",
  "Phil MARTIN",
  "Ranju MARTIN",
  "Françoise LATOULIE",
  "Michelle OBAMA"
];

const MENU = [
  {
    key: "entree",
    label: "Entrée",
    options: [
      {
        id: "saint-jacques",
        short: "Saint-Jacques",
        dish: "La Saint-Jacques de nos Côtes",
        desc: "Crème de chou-fleur & truffe"
      },
      {
        id: "foie-gras",
        short: "Foie gras",
        dish: "Foie gras au vin jaune",
        desc: "Confit exotique à la vanille & croustillant d'épices"
      },
      {
        id: "lotte",
        short: "Lotte",
        dish: "Lotte & son bouillon de langoustines à l'encre de seiche",
        desc: "Coco de Paimpol au jus de moule & girolle"
      }
    ]
  },
  {
    key: "plat",
    label: "Plat",
    options: [
      {
        id: "canard",
        short: "Canard",
        dish: "Filet de canard",
        desc: "Millefeuille de butternut"
      },
      {
        id: "mont-dor",
        short: "Mont d'Or",
        dish: "Mont d'Or rôti",
        desc: "Et sa confiture de Noël"
      }
    ]
  },
  {
    key: "dessert",
    label: "Dessert",
    options: [
      {
        id: "boule-noel",
        short: "Boule de Noël",
        dish: "La boule de Noël",
        desc: "Orange & marron"
      }
    ]
  }
];

const SHARED_ENDPOINT = "https://script.google.com/macros/s/AKfycbx4vRnXaP8mIeiyPzwuZ336dX-V-K3jIIMLHepkfQS0ze2zS5_py8bloCrfRf7O5bH4yQ/exec";
const STORAGE_KEY = "valmannat-choices-v1";

const state = {
  guest: null,
  choices: {}
};

function loadLocal() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveLocal(all) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

function loadShared() {
  return new Promise((resolve) => {
    const cb = "__valmannat_cb_" + Date.now();
    const script = document.createElement("script");
    window[cb] = (data) => {
      delete window[cb];
      script.remove();
      resolve(data || {});
    };
    script.onerror = () => {
      delete window[cb];
      script.remove();
      resolve({});
    };
    script.src = SHARED_ENDPOINT + "?callback=" + cb;
    document.head.appendChild(script);
  });
}

async function loadAll() {
  if (SHARED_ENDPOINT) {
    return loadShared();
  }
  return loadLocal();
}

async function saveOne(guest, choice) {
  if (SHARED_ENDPOINT) {
    await fetch(SHARED_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ guest, choice })
    });
    return;
  }
  const all = loadLocal();
  all[guest] = choice;
  saveLocal(all);
}

function currentChoice() {
  return state.choices[state.guest] || { entree: null, plat: null, dessert: null };
}

function buildGuestSelect() {
  const select = document.getElementById("guest-select");
  GUESTS.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    select.appendChild(opt);
  });
  select.addEventListener("change", () => {
    state.guest = select.value || null;
    renderMenu();
    renderRecap();
  });
}

function buildMenuSections() {
  const container = document.getElementById("menu-sections");
  MENU.forEach((course, index) => {
    const title = document.createElement("h3");
    title.className = "course-title";
    title.textContent = course.label;
    container.appendChild(title);

    course.options.forEach((option, i) => {
      if (i > 0) {
        const sep = document.createElement("p");
        sep.className = "or-sep";
        sep.textContent = "ou";
        container.appendChild(sep);
      }
      const label = document.createElement("label");
      label.className = "choice";
      label.dataset.course = course.key;
      label.dataset.option = option.id;

      const input = document.createElement("input");
      input.type = "radio";
      input.name = course.key;
      input.value = option.id;
      input.addEventListener("change", () => onChoice(course.key, option.id));

      const body = document.createElement("span");
      const dish = document.createElement("div");
      dish.className = "dish";
      dish.textContent = option.dish;
      const desc = document.createElement("div");
      desc.className = "desc";
      desc.textContent = option.desc;
      body.appendChild(dish);
      body.appendChild(desc);

      label.appendChild(input);
      label.appendChild(body);
      container.appendChild(label);
    });
  });
}

async function onChoice(courseKey, optionId) {
  if (!state.guest) return;
  const choice = currentChoice();
  choice[courseKey] = optionId;
  state.choices[state.guest] = choice;
  await saveOne(state.guest, choice);
  renderMenu();
  renderRecap();
}

function renderMenu() {
  const choice = currentChoice();
  document.querySelectorAll(".choice").forEach((el) => {
    const courseKey = el.dataset.course;
    const optionId = el.dataset.option;
    const input = el.querySelector("input");
    input.checked = state.guest != null && choice[courseKey] === optionId;
    el.classList.toggle("selected", input.checked);
  });
}

function findOption(courseKey, optionId) {
  const course = MENU.find((c) => c.key === courseKey);
  return course ? course.options.find((o) => o.id === optionId) : null;
}

function renderRecap() {
  const all = state.choices;
  const total = GUESTS.length;
  const done = GUESTS.filter((g) => {
    const c = all[g];
    return c && c.entree && c.plat && c.dessert;
  }).length;

  document.getElementById("progress").innerHTML =
    "Menus choisis <strong>" + done + " / " + total + "</strong>";
  document.getElementById("all-done").hidden = done !== total;

  const countsEl = document.getElementById("counts");
  countsEl.innerHTML = "";
  MENU.forEach((course) => {
    const h = document.createElement("h3");
    h.textContent = course.label;
    countsEl.appendChild(h);
    course.options.forEach((option) => {
      const n = GUESTS.filter((g) => all[g] && all[g][course.key] === option.id).length;
      const row = document.createElement("div");
      row.className = "count-row";
      const name = document.createElement("span");
      name.textContent = option.short;
      const count = document.createElement("span");
      count.className = "n";
      count.textContent = n;
      row.appendChild(name);
      row.appendChild(count);
      countsEl.appendChild(row);
    });
  });

  const tbody = document.querySelector("#recap-table tbody");
  tbody.innerHTML = "";
  GUESTS.forEach((guest) => {
    const tr = document.createElement("tr");
    const nameTd = document.createElement("td");
    nameTd.textContent = guest;
    tr.appendChild(nameTd);
    ["entree", "plat", "dessert"].forEach((courseKey) => {
      const td = document.createElement("td");
      const c = all[guest];
      if (c && c[courseKey]) {
        const opt = findOption(courseKey, c[courseKey]);
        td.textContent = opt ? opt.short : "—";
      } else {
        td.textContent = "—";
        td.className = "pending";
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

async function init() {
  state.choices = await loadAll();
  buildGuestSelect();
  buildMenuSections();
  const note = document.getElementById("mode-note");
  note.textContent = SHARED_ENDPOINT
    ? "Vos choix sont partagés avec tous les invités."
    : "Mode démo : les choix sont enregistrés uniquement dans ce navigateur.";
  renderMenu();
  renderRecap();
}

init();
