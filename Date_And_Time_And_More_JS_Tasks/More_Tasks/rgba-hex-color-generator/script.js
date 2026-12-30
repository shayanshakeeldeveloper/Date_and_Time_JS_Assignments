let redInput = document.getElementById("red");
let greenInput = document.getElementById("green");
let blueInput = document.getElementById("blue");
let alphaInput = document.getElementById("alpha");

let redVal = document.getElementById("red-val");
let greenVal = document.getElementById("green-val");
let blueVal = document.getElementById("blue-val");
let alphaVal = document.getElementById("alpha-val");

let colorPreview = document.getElementById("color-preview");
let previewLabel = document.getElementById("preview-label");
let hexCode = document.getElementById("hex-code");
let rgbaCode = document.getElementById("rgba-code");

let randomBtn = document.getElementById("random-btn");
let copyHexBtn = document.getElementById("copy-hex");
let copyRgbaBtn = document.getElementById("copy-rgba");

let toHex = (value) => {
  let hex = Number(value).toString(16).toUpperCase();
  return hex.length === 1 ? "0" + hex : hex;
};

let updateColor = () => {
  let r = redInput.value;
  let g = greenInput.value;
  let b = blueInput.value;
  let a = alphaInput.value;

  redVal.textContent = r;
  greenVal.textContent = g;
  blueVal.textContent = b;
  alphaVal.textContent = a;

  let hex = "#" + toHex(r) + toHex(g) + toHex(b);
  let rgba = "rgba(" + r + ", " + g + ", " + b + ", " + a + ")";

  colorPreview.style.backgroundColor = rgba;
  previewLabel.textContent = hex;
  hexCode.textContent = hex;
  rgbaCode.textContent = rgba;
};

let inputs = [redInput, greenInput, blueInput, alphaInput];
inputs.forEach((input) => {
  input.addEventListener("input", updateColor);
});

randomBtn.addEventListener("click", () => {
  redInput.value = Math.floor(Math.random() * 256);
  greenInput.value = Math.floor(Math.random() * 256);
  blueInput.value = Math.floor(Math.random() * 256);
  alphaInput.value = (Math.random() * 0.7 + 0.3).toFixed(2);
  updateColor();
});

let copyText = (text, button) => {
  navigator.clipboard.writeText(text).then(() => {
    let original = button.textContent;
    button.textContent = "Copied!";
    setTimeout(() => {
      button.textContent = original;
    }, 1200);
  });
};

copyHexBtn.addEventListener("click", () => {
  copyText(hexCode.textContent, copyHexBtn);
});

copyRgbaBtn.addEventListener("click", () => {
  copyText(rgbaCode.textContent, copyRgbaBtn);
});

updateColor();
