const form = document.querySelector(".signup-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.querySelector("input").value;

  if (email) {
    alert("Thank you! You'll be notified at launch.");
    form.reset();
  }
});
