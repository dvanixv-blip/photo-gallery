
window.upDate = function(previewPic) {
    const imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.style.backgroundSize = "contain";
    imageDiv.style.backgroundRepeat = "no-repeat";
    imageDiv.style.backgroundPosition = "center";
    imageDiv.textContent = previewPic.alt;
};

window.undo = function() {
    const imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "none";
    imageDiv.textContent = "Hover over an image below to display here.";
};
