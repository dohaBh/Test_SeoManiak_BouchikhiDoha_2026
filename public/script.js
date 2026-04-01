const moodSelect = document.getElementById("mood");
const button = document.getElementById("getActivity");
const activityEl = document.getElementById("activity");
const newInput = document.getElementById("newActivity");
const addBtn = document.getElementById("addActivity");
const emojiContainer = document.getElementById("emoji-container");
const showListBtn = document.getElementById("showList");
const activityList = document.getElementById("activityList");
const editForm = document.getElementById("editForm");
const editActivityInput = document.getElementById("editActivity");
const editColorInput = document.getElementById("editColor");
const editIndexInput = document.getElementById("editIndex");
const saveEditBtn = document.getElementById("saveEdit");
const cancelEditBtn = document.getElementById("cancelEdit");

let currentMood = "happy";


button.addEventListener("click", async () => {
  const mood = moodSelect.value;
  currentMood = mood;
  launchEmojiWave(mood);
  const res = await fetch(`/api/activity?mood=${mood}`);
  const data = await res.json();
  activityEl.textContent = data.activity;
  document.body.style.background = data.color;
});


addBtn.addEventListener("click", async () => {
  const mood = moodSelect.value;
  const activity = newInput.value.trim();
  const color = document.getElementById("newColor").value;

  if (!activity) return alert("Écris une activité !");

  await fetch("/api/activity", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood, activity, color })
  });

  newInput.value = "";
  alert("Activité ajoutée !");
  if (activityList.style.display !== "none") loadList();
});


showListBtn.addEventListener("click", () => {
  if (activityList.style.display === "none") {
    activityList.style.display = "block";
    showListBtn.textContent = "🙈 Masquer";
    loadList();
  } else {
    activityList.style.display = "none";
    showListBtn.textContent = "📋 Voir mes activités";
    editForm.style.display = "none";
  }
});

moodSelect.addEventListener("change", () => {
  if (activityList.style.display !== "none") loadList();
  editForm.style.display = "none";
});

async function loadList() {
  const mood = moodSelect.value;
  const res = await fetch(`/api/activities?mood=${mood}`);
  const data = await res.json();

  activityList.innerHTML = "";

  if (data.length === 0) {
    activityList.innerHTML = "<li style='color:#999'>Aucune activité pour ce mood.</li>";
    return;
  }

  data.forEach((item, index) => {
    const li = document.createElement("li");
    li.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 10px;
      margin-bottom: 8px;
      border-radius: 10px;
      background: ${item.color}33;
      border-left: 4px solid ${item.color};
      font-size: 14px;
    `;

    const span = document.createElement("span");
    span.textContent = item.activity;

    const btnGroup = document.createElement("div");
    btnGroup.style.display = "flex";
    btnGroup.style.gap = "6px";


    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.style.cssText = "padding: 4px 8px; font-size: 12px; margin: 0; background: #f0a500;";
    editBtn.addEventListener("click", () => openEdit(index, item));


    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.style.cssText = "padding: 4px 8px; font-size: 12px; margin: 0; background: #e74c3c;";
    delBtn.addEventListener("click", () => deleteActivity(index));

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(btnGroup);
    activityList.appendChild(li);
  });
}


async function deleteActivity(index) {
  if (!confirm("Supprimer cette activité ?")) return;
  const mood = moodSelect.value;

  await fetch("/api/activity", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood, index })
  });

  loadList();
}


function openEdit(index, item) {
  editForm.style.display = "block";
  editActivityInput.value = item.activity;
  editColorInput.value = item.color;
  editIndexInput.value = index;
  editForm.scrollIntoView({ behavior: "smooth" });
}

saveEditBtn.addEventListener("click", async () => {
  const mood = moodSelect.value;
  const index = parseInt(editIndexInput.value);
  const activity = editActivityInput.value.trim();
  const color = editColorInput.value;

  if (!activity) return alert("L'activité ne peut pas être vide !");

  await fetch("/api/activity", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood, index, activity, color })
  });

  editForm.style.display = "none";
  loadList();
  alert("Activité modifiée !");
});

cancelEditBtn.addEventListener("click", () => {
  editForm.style.display = "none";
});


const moodEmojis = { happy: "😊", tired: "😴", stressed: "😡" };

function launchEmojiWave(mood) {
  for (let i = 0; i < 10; i++) {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.textContent = moodEmojis[mood];
    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.fontSize = (30 + Math.random() * 30) + "px";
    emoji.style.animationDuration = (3 + Math.random() * 2) + "s";
    emojiContainer.appendChild(emoji);
    emoji.addEventListener("animationend", () => emoji.remove());
  }
}

setInterval(() => {
  launchEmojiWave(currentMood);
}, 1000);