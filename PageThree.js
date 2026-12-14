const Video = document.getElementById("Video")
const Btn = document.getElementById("Btm")
Video.style.display="none"

Btn.addEventListener("click", () => {
    if(Video.style.display="block") {
        console.log("Video alredy shown!!")
    }
    else{
       Video.style.display="block"
       console.log("You've got rickrolled LOL!!!") 
    }
})