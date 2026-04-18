// 🔀 Shuffle order (DOM rearrange)
function shuffleOrder() {
  const container = document.getElementById("container");
  const items = Array.from(container.children);

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    container.appendChild(items[j]);
  }
}

// 🎲 Random positions
function randomPositions() {
  const items = document.querySelectorAll(".item");

  items.forEach(item => {
    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 100);

    item.style.left = x + "px";
    item.style.top = y + "px";
  });
}

// 🔥 Combine both
function shuffleEverything() {
  shuffleOrder();
  randomPositions();
}

// 🚀 Run on load
window.onload = shuffleEverything;


// Existing fight function (keep yours)
async function startFight() {
  const input = document.getElementById("userInput").value;
  const fightBox = document.getElementById("fightBox");

  if (!input) {
    alert("Enter something 😤");
    return;
  }

  fightBox.innerText = "⚔️ AI fighting...";

  try {
    const res = await fetch("http://localhost:5000/fight", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: input }),
    });

    const data = await res.json();
    fightBox.innerText = data.reply;

    // 🔀 chaos after response
    shuffleEverything();

  } catch (error) {
    fightBox.innerText = "Error 😢";
  }
}