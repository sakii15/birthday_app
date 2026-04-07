function showTeddy() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("teddyBox").classList.remove("hidden");
}

function openLetter() {
    document.getElementById("teddyBox").style.display = "none";
    document.getElementById("popup").style.display = "block";
    showPage(1);
}

function showPage(num) {
    let pages = document.querySelectorAll(".page");
    pages.forEach(p => p.style.display = "none");
    document.getElementById("page" + num).style.display = "block";
}

function nextPage(num) {
    showPage(num);
}

function showCamera() {
    document.getElementById("popup").style.display = "none";
    document.getElementById("cameraBtn").style.display = "block";
}

function playVideo() {
    document.getElementById("cameraBtn").style.display = "none";
    document.getElementById("giftBox").classList.remove("hidden");

    let video = document.getElementById("bgVideo");
    video.muted = false;
    video.play();

    // 🎬 Play hug video
    let hug = document.getElementById("hugVideo");
    if (hug) {
        hug.play();
    }

    launchFireworks();
}