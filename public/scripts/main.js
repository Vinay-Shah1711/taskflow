// ── main.js ── Frontend JavaScript for TaskFlow ──

// Runs after the whole page HTML is loaded
document.addEventListener("DOMContentLoaded", function () {

  // ── 1. Confirm before delete ──────────────────────────────────
  // (Already handled inline with onsubmit in EJS, this is backup)

  // ── 2. Auto-focus on the title input when page loads ──────────
  const titleInput = document.querySelector("input[name='title']");
  if (titleInput) {
    titleInput.focus();
  }

  // ── 3. Show character count warning on title input ────────────
  if (titleInput) {
    titleInput.addEventListener("input", function () {
      if (this.value.length > 80) {
        this.style.borderColor = "red";
      } else {
        this.style.borderColor = "";
      }
    });
  }

  // ── 4. Highlight task card on hover ───────────────────────────
  const cards = document.querySelectorAll(".task-card");
  cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
      card.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.boxShadow = "none";
    });
  });

});
