window.addEventListener("scroll",()=>{


let scroll =
window.scrollY;



document.querySelector(".background")
.style.transform =
`translateY(${scroll*.4}px)`;



document.querySelector(".forest-bg")
.style.transform =
`translateY(${scroll*.3}px)`;



document.querySelector(".planet")
.style.transform =
`translateY(${scroll*.25}px)`;



document.querySelector(".city-bg")
.style.transform =
`translateY(${scroll*.35}px)`;



document.querySelector(".buildings")
.style.transform =
`translateY(${scroll*.45}px)`;





let items =
document.querySelectorAll(".reveal");



items.forEach(item=>{


let top =
item.getBoundingClientRect().top;


if(top < window.innerHeight-100)

{

item.classList.add("active");

}


});



});