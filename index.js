const photos = [

{
img:"images/photo3.jpg",
text:"Her smile is my forever sunshine."
},

{
img:"images/photo5.jpg",
text:"You makes every moment feel a little more special ✨"
},

{
img:"images/photo6.jpg",
text:"You puts her heart into the little things that matter 💛"
},

{
img:"images/photo8.jpg",
text:"A peaceful moment."
},

{
img:"images/photo9.jpg",
text:"Enjoying the sunset and the peaceful view. 🌅."
},

{
img:"images/photo10.jpg",
text:"Focused on code, thinking of her."
},

{
img:"images/photo11.jpg",
text:"Self care break at parlour."
},

{
img:"images/photo12.jpg",
text:"Shy smile."
},

{
img:"images/photo1.jpg",
text:"My favorite first memory of her simple, sweet, and unforgettable 💛."
},

{
img:"images/photo14.jpg",
text:"Your smile looks natural and makes the moment feel good 😊."
},

{
img:"images/photo7.jpg",
text:"lovely vibe 🙂."
},

{
img:"images/photo16.jpg",
text:"Pure Happy Vibes."
},

{
img:"images/photo4.jpg",
text:"Have only one selfie with you, but it means a lot to me."
},

{
img:"images/photo15.jpg",
text:"Every shot looks good."
},

];

const gallery = document.getElementById("gallery");

photos.forEach(photo => {

const card = document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${photo.img}">

<div class="card-content">

<p>${photo.text}</p>

<span class="like-btn">❤️ Like</span>

</div>

`;

gallery.appendChild(card);

});


// like button logic

document.addEventListener("click",function(e){

if(e.target.classList.contains("like-btn")){

e.target.classList.toggle("liked");

if(e.target.classList.contains("liked")){

e.target.innerText="❤️ Liked";

}else{

e.target.innerText="❤️ Like";

}

}

});


// floating hearts

const container=document.querySelector(".floating-container");

function createHeart(){

const heart=document.createElement("div");

heart.className="float-heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(Math.random()*3+4)+"s";

container.appendChild(heart);

setTimeout(()=>{
heart.remove();
},6000);

}

setInterval(createHeart,600);