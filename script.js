const display = document.getElementById("image");
function upDate(previewPic) {
    display.style.backgroundImage = `url("${previewPic.src}")`;
    display.style.backgroundSize = "contain";
    display.style.backgroundRepeat = "no-repeat";
    display.style.backgroundPosition = "center";
    display.textContent = previewPic.alt;
}

function undo() {
    display.style.backgroundImage = "none";
    display.textContent = "Hover over an image below to display here.";
}
