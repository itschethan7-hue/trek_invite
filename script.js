const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const form = document.getElementById("inviteForm");
const buttonsArea = document.getElementById("buttonsArea");
const agree = document.getElementById("agree");
const responsesBody = document.getElementById("responsesBody");
const downloadBtn = document.getElementById("downloadBtn");

let responses = JSON.parse(localStorage.getItem("trekResponses") || "[]");

function renderTable() {
  responsesBody.innerHTML = "";
  responses.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.name}</td>
      <td>${r.phone}</td>
      <td>${r.agreed}</td>
      <td>${r.time}</td>
    `;
    responsesBody.appendChild(tr);
  });
}

function moveNoButton() {
  const areaRect = buttonsArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const maxX = areaRect.width - btnRect.width;
  const maxY = areaRect.height - btnRect.height;
  const x = Math.max(0, Math.random() * maxX);
  const y = Math.max(0, Math.random() * maxY);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    message.textContent = "Please enter your name and number first.";
    message.style.color = "#fde68a";
    return;
  }

  agree.checked = true;
  message.textContent = "Yes is the only acceptable answer for this final year trip!";
  message.style.color = "#dcfce7";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    message.textContent = "Please fill name and number.";
    message.style.color = "#fde68a";
    return;
  }

  if (!agree.checked) {
    message.textContent = "Please tick the agreement checkbox.";
    message.style.color = "#fde68a";
    return;
  }

  const row = {
    name,
    phone,
    agreed: "Yes",
    time: new Date().toLocaleString()
  };

  responses.push(row);
  localStorage.setItem("trekResponses", JSON.stringify(responses));
  renderTable();

  message.textContent = `Thanks ${name}! Your agreement has been saved.`;
  message.style.color = "#dcfce7";
  form.reset();
});

downloadBtn.addEventListener("click", () => {
  if (responses.length === 0) {
    message.textContent = "No responses to download yet.";
    message.style.color = "#fde68a";
    return;
  }

  const header = ["Name", "Number", "Agreed", "Time"];
  const csvRows = [
    header.join(","),
    ...responses.map(r => [r.name, r.phone, r.agreed, r.time].map(v => `"${String(v).replaceAll('"', '""')}"`).join(","))
  ];

  const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "gangadikal_trek_responses.csv";
  a.click();
  URL.revokeObjectURL(url);
});

renderTable();