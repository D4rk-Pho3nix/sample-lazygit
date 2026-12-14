const button = document.querySelector("#change-message");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Nice! You changed a file in the project.";
});

console.log("Heyyyyyyyyyyy");