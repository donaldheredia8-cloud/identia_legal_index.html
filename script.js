var nav=document.getElementById("nav"),mb=document.getElementById("mb");
mb.onclick=function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nav.addEventListener("click",function(e){if(e.target.tagName==="A")nav.classList.remove("open")});
var els=document.querySelectorAll(".rv");
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}})},{threshold:.1});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add("on")})}
var f=document.getElementById("form");
if(f)f.addEventListener("submit",function(e){e.preventDefault();document.getElementById("ok").style.display="block";f.reset()});
