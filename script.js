const button = document.getElementById("generate");
const input = document.getElementById("input");
const img = document.getElementById("qrimg");
const imgbox =document.querySelector(".imgbox")
function generateQR() {
    img.src = ""
    if(input.value.length > 0) {
        img.classList.add("incH")
        img.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + input.value;
        imgbox.classList.add("showimg");
        img.classList.add("imgborder")
    }
    else{        
        input.classList.add("error")
        setTimeout(() => {
            input.classList.remove("error")
        },1000)
    }
}

button.addEventListener("click", () => {
    generateQR()
})