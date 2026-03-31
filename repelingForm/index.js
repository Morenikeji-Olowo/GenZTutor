const login_btn = document.getElementById("login-btn");
const uname = document.getElementById("username");
const pass = document.getElementById("password");
const message = document.getElementById("message");
const scene = document.getElementById("scene");

const taunts = [
  "Nice try!",
  "Not so fast!",
  "Fill the form first!",
  "Come back later",
  "Catch me if you can!",
];

let btn_position = {
  x: 0,
  y: 0,
};

let is_ready = false;

function check_if_ready() {
  const username = uname.value.trim();
  const password = pass.value.trim();

  is_ready = username.length > 4 && password.length > 4;

  if (is_ready) {
    login_btn.classList.add("ready");
    message.textContent = "You can proceed to login";
    message.style.color = "#4ade80";

    btn_position = { x: 0, y: 0 };
    login_btn.style.left = "0px";
    login_btn.style.top = "0px";
  } else {
    login_btn.classList.remove("ready");
  }
}

uname.addEventListener("input", check_if_ready);
pass.addEventListener("input", check_if_ready);

let lastTauntTime = 0;

scene.addEventListener("mousemove", (e) => {
  if (is_ready) return;

  const now = Date.now();
  if (now - lastTauntTime > 500) {
    const i = Math.floor(Math.random() * taunts.length);
    message.textContent = taunts[i];
    message.style.color = "#f87171";
    lastTauntTime = now;
  }

  const rect = login_btn.getBoundingClientRect();

  const bx = rect.left + rect.width / 2;
  const by = rect.top + rect.height / 2;

  const dx = e.clientX - bx;
  const dy = e.clientY - by;

  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist === 0) return;

  const threshold = 90;

  if (dist < threshold) {
    const force = (threshold - dist) / threshold;

    btn_position.x -= (dx / dist) * force * 80;
    btn_position.y -= (dy / dist) * force * 80;

    btn_position.x = Math.max(-80, Math.min(80, btn_position.x));
    btn_position.y = Math.max(-60, Math.min(60, btn_position.y));

    login_btn.style.transform = `
  translate(-50%, -50%) 
  translate(${btn_position.x}px, ${btn_position.y}px)
`;
  }
});

login_btn.addEventListener("click", () => {
  if (is_ready) {
    message.textContent = "Logged in!";
    message.style.color = "#4ade80";
  }
});
