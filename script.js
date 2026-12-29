// Change this to your real email address
const EMAIL = "freshtia.team@gmail.com";

// Pickup demo
const title = document.getElementById("demo-title");
const text = document.getElementById("demo-text");
const qr = document.getElementById("demo-qr");
const button = document.getElementById("demo-button");

const stages = [
  { title: "A tray of food, near closing time", text: "A cookhouse posts its unsold tray in the app.", button: "Reserve it", showQr: false },
  { title: "Reserved for you", text: "Show this code when you get there.", button: "Scan the code", showQr: true },
  { title: "Picked up", text: "One tray eaten, not thrown away.", button: "Start again", showQr: false }
];
let current = 0;

// Decorative pattern, not a real QR code
for (let i = 0; i < 100; i++) {
  const cell = document.createElement("span");
  if ((i * 7 + Math.floor(i / 10) * 3) % 5 < 2) cell.className = "on";
  qr.appendChild(cell);
}

button.addEventListener("click", () => {
  current = (current + 1) % stages.length;
  const stage = stages[current];
  title.textContent = stage.title;
  text.textContent = stage.text;
  button.textContent = stage.button;
  qr.hidden = !stage.showQr;
});

// Contact form: opens the visitor's email app
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const message = document.getElementById("message").value;
  const subject = encodeURIComponent(`Freshtia: ${role} - ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}`);
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById("form-note").textContent = `Your email app should open. If it doesn't, write to ${EMAIL}.`;
});
