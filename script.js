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
// Contact form: sends the message through Formspree
const FORM_URL = "https://formspree.io/f/mnpvwlvr";

const form = document.getElementById("contact-form");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const note = document.getElementById("form-note");
  const value = (id) => document.getElementById(id).value;
  note.textContent = "Sending...";
  try {
    const response = await fetch(FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: value("name"),
        email: value("email"),
        role: value("role"),
        message: value("message")
      })
    });
    if (!response.ok) throw new Error();
    note.textContent = "Thank you, your message was sent.";
    form.reset();
  } catch {
    note.textContent = "Sorry, the message wasn't sent. Please try again."; 
  }
});
