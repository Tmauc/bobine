/** Every button with data-copy puts its text on the clipboard and says so. */
export function mountCopy(): void {
  document.querySelectorAll<HTMLButtonElement>("button[data-copy]").forEach((button) => {
    const label = button.textContent;
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", () => {
      navigator.clipboard.writeText(button.dataset.copy ?? "").then(
        () => {
          button.textContent = "Copié";
        },
        () => {
          button.textContent = "Copie refusée";
        },
      );
      window.setTimeout(() => {
        button.textContent = label;
      }, 2000);
    });
  });
}
