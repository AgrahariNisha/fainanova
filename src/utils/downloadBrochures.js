import grapesBrochure from "../assets/RIHAN/BROCHURE/FAINA GRAPES.pdf";
import cornBrochure from "../assets/RIHAN/BROCHURE/FAINA BOILED CORN.pdf";

const BROCHURES = [
  { label: "Grapes Brochure", url: grapesBrochure, filename: "FAINA GRAPES.pdf" },
  { label: "Corn Brochure", url: cornBrochure, filename: "FAINA BOILED CORN.pdf" },
];

function downloadBrochure(file) {
  const link = document.createElement("a");
  link.href = file.url;
  link.download = file.filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function closeChooser(overlay) {
  overlay.remove();
  document.removeEventListener("keydown", overlay._handleEscape);
}

function createChoiceButton(file, overlay) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = file.label;
  button.style.cssText = [
    "border:1px solid rgba(84,30,97,.16)",
    "background:#fff",
    "color:#3d1549",
    "border-radius:8px",
    "padding:12px 14px",
    "font-weight:800",
    "cursor:pointer",
    "text-align:left",
  ].join(";");
  button.addEventListener("click", () => {
    downloadBrochure(file);
    closeChooser(overlay);
  });
  return button;
}

export function downloadAllBrochures() {
  const existing = document.querySelector("[data-brochure-chooser]");
  if (existing) {
    existing.remove();
  }

  const overlay = document.createElement("div");
  overlay.setAttribute("data-brochure-chooser", "true");
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:10000",
    "display:grid",
    "place-items:center",
    "padding:20px",
    "background:rgba(18,12,24,.42)",
  ].join(";");

  const dialog = document.createElement("div");
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", "Choose brochure");
  dialog.style.cssText = [
    "width:min(360px,100%)",
    "background:#fff",
    "border-radius:10px",
    "box-shadow:0 24px 70px rgba(32,16,56,.28)",
    "padding:20px",
    "font-family:inherit",
  ].join(";");

  const title = document.createElement("h2");
  title.textContent = "Download Brochure";
  title.style.cssText = "margin:0 0 12px;color:#3d1549;font-size:20px;";

  const options = document.createElement("div");
  options.style.cssText = "display:grid;gap:10px;";
  BROCHURES.forEach((file) => options.appendChild(createChoiceButton(file, overlay)));

  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = "Cancel";
  cancel.style.cssText = [
    "margin-top:12px",
    "border:0",
    "background:transparent",
    "color:#6b5d72",
    "font-weight:700",
    "cursor:pointer",
    "padding:8px",
  ].join(";");
  cancel.addEventListener("click", () => closeChooser(overlay));

  overlay._handleEscape = (event) => {
    if (event.key === "Escape") {
      closeChooser(overlay);
    }
  };
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeChooser(overlay);
    }
  });
  document.addEventListener("keydown", overlay._handleEscape);

  dialog.append(title, options, cancel);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);
}
