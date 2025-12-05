function getrandomcolor(){
let letters ="0123456789ABCDEF"
let color ="#";

for (i=0; i<6; i++){
    color += letters[Math.floor(Math.random()*16)];
}
return color
}
document.getElementById('changecolorbtn').addEventListener("click",()=>{
const  newcolor= getrandomcolor();
document.body.style.background =newcolor;
})