// selecting pop and overlay
var popup=document.querySelector(".pop")
var overlaying=document.querySelector(".overlay")
var addpopup=document.getElementById("adopup")
addpopup.addEventListener("click",function(){

    popup.style.display="block"
    overlaying.style.display="block"
})
//select the cancel button

var cancelbtn = document.getElementById("can");

cancelbtn.addEventListener("click", function(event) {
    event.preventDefault();
    popup.style.display = "none";
    overlaying.style.display = "none";
});
//select container,addthis,bookauthor,book, short 
var contain=document.querySelector(".cont")
var adbook=document.getElementById("book")
var adtitle=document.getElementById("bookauthor")
var short=document.getElementById("short")
var add=Document.getElementById("addthis")
 
 adbook.addEventListener("click",function(event){
    event.preventDefault
    var div=document.createElement("div")
    div.setAttribute("class","book-cont")
    div.innerHTML=`<h2>${adtitle.value}<h2>
    container.append(div)`
    
 })