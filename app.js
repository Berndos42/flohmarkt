let items = JSON.parse(localStorage.getItem("items")) || [];

function save(){
localStorage.setItem("items",JSON.stringify(items));
}

function addItem(){

let item={
title:document.getElementById("title").value,
price:document.getElementById("price").value,
image:document.getElementById("image").value,
desc:document.getElementById("desc").value
};

items.push(item);
save();
display();
}

function display(){

let container=document.getElementById("items");
container.innerHTML="";

items.forEach((i,index)=>{

container.innerHTML+=`

<div class="item">

<img src="${i.image}">
<h3>${i.title}</h3>

<p>${i.desc}</p>

<p class="price">${i.price} €</p>

<button onclick="removeItem(${index})">Löschen</button>

</div>

`;

});
}

function removeItem(index){
items.splice(index,1);
save();
display();
}

function searchItems(){

let search=document.getElementById("search").value.toLowerCase();

let container=document.getElementById("items");
container.innerHTML="";

items.filter(i=>i.title.toLowerCase().includes(search))
.forEach((i,index)=>{

container.innerHTML+=`

<div class="item">

<img src="${i.image}">
<h3>${i.title}</h3>

<p>${i.desc}</p>

<p class="price">${i.price} €</p>

<button onclick="removeItem(${index})">Löschen</button>

</div>

`;

});
}

display();