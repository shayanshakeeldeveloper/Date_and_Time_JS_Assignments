let hOffset = document.getElementById("h-offset");
let vOffset = document.getElementById("v-offset");
let blurRadius = document.getElementById("blur-radius");
let spreadRadius = document.getElementById("spread-radius");
let shadowOpacity = document.getElementById("shadow-opacity");
let shadowColor = document.getElementById("shadow-color");
let insetToggle = document.getElementById("inset-toggle");

let hOffsetVal = document.getElementById("h-offset-val");
let vOffsetVal = document.getElementById("v-offset-val");
let blurRadiusVal = document.getElementById("blur-radius-val");
let spreadRadiusVal = document.getElementById("spread-radius-val");
let shadowOpacityVal = document.getElementById("shadow-opacity-val");

let previewBox = document.getElementById("preview-box");
let cssCode = document.getElementById("css-code");
let copyBtn = document.getElementById("copy-btn");
let resetBtn = document.getElementById("reset-btn");

let hexToRgba = (hex, opacity) => {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  return "rgba(" + r + ", " + g + ", " + b + ", " + opacity + ")";
};

let updateShadow = () => {
  let h = hOffset.value;
  let v = vOffset.value;
  let blur = blurRadius.value;
  let spread = spreadRadius.value;
  let opacity = shadowOpacity.value;
  let color = hexToRgba(shadowColor.value, opacity);
  let inset = insetToggle.checked ? "inset " : "";

  hOffsetVal.textContent = h + "px";
  vOffsetVal.textContent = v + "px";
  blurRadiusVal.textContent = blur + "px";
  spreadRadiusVal.textContent = spread + "px";
  shadowOpacityVal.textContent = opacity;

  let shadowValue = inset + h + "px " + v + "px " + blur + "px " + spread + "px " + color;
  previewBox.style.boxShadow = shadowValue;
  cssCode.textContent = "box-shadow: " + shadowValue + ";";
};

let inputs = [hOffset, vOffset, blurRadius, spreadRadius, shadowOpacity, shadowColor, insetToggle];
inputs.forEach((input) => {
  input.addEventListener("input", updateShadow);
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(cssCode.textContent).then(() => {
    let originalText = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  });
});

resetBtn.addEventListener("click", () => {
  hOffset.value = 10;
  vOffset.value = 10;
  blurRadius.value = 20;
  spreadRadius.value = 0;
  shadowOpacity.value = 0.35;
  shadowColor.value = "#111111";
  insetToggle.checked = false;
  updateShadow();
});

updateShadow();
