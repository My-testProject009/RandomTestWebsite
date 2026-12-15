const btn = document.getElementById("Btn");
const count = document.getElementById("count");
const link = document.getElementById("Page3");
link.style.display = "none";
let N = 0;
const Check = document.getElementById("Check")
const UserResult = document.getElementById("passwordResult")
const A = "Triple Sushi"
const ErrorMsg = document.getElementById("ErrorMessage")
ErrorMsg.style.display="none"

btn.addEventListener("click", () => {
    N++;
    if (N===100) {
        count.textContent = "GG 100 Clicks!!"
    } else {
        if (N===10) {count.textContent = "10 clicks!"}
        else{if(N===50) {link.style.display = "block";count.textContent=50;}
             else{count.textContent = N;}
       
    }
}
});

Check.addEventListener("click", () => {
    if(UserResult.value.trim()===A) {
        window.location.href="Scripts/HTML/Page4.html"
    }
    else{
        ErrorMsg.style.display="block"
    }
})