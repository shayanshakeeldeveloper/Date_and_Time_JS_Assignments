let previewTextInput = document.getElementById("preview-text-input");
let hOffset = document.getElementById("h-offset");
let vOffset = document.getElementById("v-offset");
let blurRadius = document.getElementById("blur-radius");
let shadowOpacity = document.getElementById("shadow-opacity");
let shadowColor = document.getElementById("shadow-color");
let textColor = document.getElementById("text-color");

let hOffsetVal = document.getElementById("h-offset-val");
let vOffsetVal = document.getElementById("v-offset-val");
let blurRadiusVal = document.getElementById("blur-radius-val");
let shadowOpacityVal = document.getElementById("shadow-opacity-val");

let previewText = document.getElementById("preview-text");
let cssCode = document.getElementById("css-code");
let copyBtn = document.getElementById("copy-btn");
let resetBtn = document.getElementById("reset-btn");

let hexToRgba = (hex, opacity) => {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  return "rgba(" + r + ", " + g + ", " + b + ", " + opacity + ")";
};

let updateTextShadow = () => {
  let text = previewTextInput.value.trim();
  previewText.textContent = text !== "" ? text : "SHADOW";

  let h = hOffset.value;
  let v = vOffset.value;
  let blur = blurRadius.value;
  let opacity = shadowOpacity.value;
  let rgba = hexToRgba(shadowColor.value, opacity);

  hOffsetVal.textContent = h + "px";
  vOffsetVal.textContent = v + "px";
  blurRadiusVal.textContent = blur + "px";
  shadowOpacityVal.textContent = opacity;

  let shadowValue = h + "px " + v + "px " + blur + "px " + rgba;
  previewText.style.color = textColor.value;
  previewText.style.textShadow = shadowValue;
  cssCode.textContent = "text-shadow: " + shadowValue + ";";
};

let inputs = [previewTextInput, hOffset, vOffset, blurRadius, shadowOpacity, shadowColor, textColor];
inputs.forEach((input) => {
  input.addEventListener("input", updateTextShadow);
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
  previewTextInput.value = "SHADOW";
  hOffset.value = 6;
  vOffset.value = 6;
  blurRadius.value = 10;
  shadowOpacity.value = 0.45;
  shadowColor.value = "#111111";
  textColor.value = "#111111";
  updateTextShadow();
});

updateTextShadow();
