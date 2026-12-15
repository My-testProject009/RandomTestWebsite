const Btn = document.getElementById("ButtonImg");

function rickrolled(videoA, HideA) {
    if(HideA) {
        videoA.style.display = "none";
    }
 
    else{
    videoA.style.display = "block";
 }
}

const V = document.getElementById("Video0")
V.style.display = "none";

Btn.addEventListener("click", () => {rickrolled(V,false);})