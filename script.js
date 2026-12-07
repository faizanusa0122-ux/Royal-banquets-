function toggleMenu(){
  document.getElementById("nav").classList.toggle("show");
}
document.querySelectorAll("#nav a").forEach(link=>{
  link.addEventListener("click",()=>document.getElementById("nav").classList.remove("show"));
});

const guests=document.getElementById("guests");
const packageSelect=document.getElementById("package");
const food=document.getElementById("food");
const totalDisplay=document.getElementById("total");

function calculateTotal(){
  const count=Math.max(0,Number(guests.value)||0);
  const packagePrice=Number(packageSelect.value);
  const foodPrice=Number(food.value);
  let extraFood=0;
  document.querySelectorAll(".extra:checked").forEach(item=>extraFood+=Number(item.value));
  let services=0;
  document.querySelectorAll(".service:checked").forEach(item=>services+=Number(item.value));
  const total=packagePrice+count*(foodPrice+extraFood)+services;
  totalDisplay.textContent="₹"+total.toLocaleString("en-IN");
}
document.querySelectorAll("#guests,#package,#food,.extra,.service").forEach(item=>{
  item.addEventListener("input",calculateTotal);
  item.addEventListener("change",calculateTotal);
});
calculateTotal();

const dateInput=document.getElementById("date");
const today=new Date();
dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().split("T")[0];

document.getElementById("bookingForm").addEventListener("submit",function(e){
  e.preventDefault();
  const whatsappNumber="919235213422";
  const selectedExtras=[...document.querySelectorAll(".extra:checked")].map(x=>x.parentElement.textContent.trim());
  const selectedServices=[...document.querySelectorAll(".service:checked")].map(x=>x.parentElement.textContent.trim());
  const booking={
    name:document.getElementById("customer").value,
    mobile:document.getElementById("mobile").value,
    event:document.getElementById("event").value,
    date:dateInput.value,
    location:document.getElementById("location").value,
    guests:guests.value,
    package:packageSelect.options[packageSelect.selectedIndex].text,
    food:food.options[food.selectedIndex].text,
    extras:selectedExtras.join(", ")||"None",
    services:selectedServices.join(", ")||"None",
    message:document.getElementById("message").value,
    total:totalDisplay.textContent
  };
  const message=`ROYAL EVENTS - NEW BOOKING

Name: ${booking.name}
Mobile: ${booking.mobile}
Event: ${booking.event}
Date: ${booking.date}
Location: ${booking.location}
Guests: ${booking.guests}
Package: ${booking.package}
Food: ${booking.food}
Extra Food: ${booking.extras}
Extra Services: ${booking.services}
Special Requirements: ${booking.message}
Estimated Total: ${booking.total}

Please contact me regarding this booking.`;
  window.open("https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message),"_blank");
});
