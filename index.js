
document.addEventListener("DOMContentLoaded",function(){
    const menubtn=document.querySelector('.toggle-btn');
    const items=document.querySelector(".collapse-items");
    const closebtn=document.querySelector(".btn-close");
    const icon=document.querySelector(".navbar-brand")
     menubtn.addEventListener('click',()=>{
       items.classList.toggle("show")
    
      
      
 } )
 closebtn.addEventListener('click',()=>{
      items.classList.remove('show')
    
     
     
 })
})
const arrow=document.querySelector('.arrow-icon');
const dropdown=document.querySelector(".dropdown-mob");
const back=document.querySelector('.backarrow');
arrow.addEventListener('click',()=>{
    dropdown.style.opacity="1";
    dropdown.style.visibility="visible"
     
     
})
const cardRow = document.getElementById("card-row");
const indicators = [document.querySelector(".indicator1"), document.querySelector(".indicator2")];

function setActiveIndicator(index) {
  indicators.forEach((btn, i) => {
    btn.style.backgroundColor = i === index ? "black" : "gray"; // active = black, inactive = gray
  });
}

indicators[0].addEventListener("click", () => {
  cardRow.scrollLeft = 0;
  setActiveIndicator(0);
});

indicators[1].addEventListener("click", () => {
  const cardWidth = cardRow.querySelector(".card2").offsetWidth;
  cardRow.scrollLeft = cardWidth + 16; // adjust for margin if needed
  setActiveIndicator(1);
});