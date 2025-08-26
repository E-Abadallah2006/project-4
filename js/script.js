
let loginheader = document.querySelector("#login-btn")
let registerheader = document.querySelector(" #register-btn")
let username = document.querySelector("#user")
let shopping = document.querySelector("#icon")
let numberofbroduct = document.querySelector("#numberofbroduct")
let gh = document.querySelector("#gh")
let btnlogout = document.querySelector(    "#btnlogout"   )

if(localStorage.getItem("firstname")){

// loginheader.remove()
registerheader.remove()
shopping.style.display = "flex"
numberofbroduct.style.display = "flex"
username.innerHTML = localStorage.getItem("firstname")

}
  



btnlogout.addEventListener(   "click"  ,  function(){

localStorage.removeItem("firstname")
localStorage.removeItem("lastname" )
localStorage.removeItem("email")
localStorage.removeItem("password")

window.location="register.html"

}


)


// //////////////////////////////////////////////////////////////////////////////////////////////////////

let allproducts = document.querySelector("#products")

let products = [

{
id:1,
title :"Blu de chanal",
price :"100$",
imgurl : "img/blu de chanale.jpg"

},

{

id:2,
title :"khamra",
price :"40$",
imgurl : "img/khamra.jpeg"

},

{
    
id:3,
title :"spice bomb extrem",
price :"90$",
imgurl : "img/spic.webp"
},


{

    id:4,
title :"allor homme sport",
price :"80$",
imgurl : "img/allore.webp"
},


{

  id:5,
title :"lemal le parfam",
price :"120$",
imgurl : "img/lemale.jpg"

},

{

  id:6,
title :"Tomford tobaco vanilla",
price :"200$",
imgurl : "img/vanila.jpg"
    
},


{

  id:7,
title :"Tomford black orkide",
price :"150$",
imgurl : "img/orkid.jpg"

},


{

      id:8,
title :"Dior suvage",
price :"100$",
imgurl :"img/sauvage.webp"
},


{

      id:9,
title :"YSL",
price :"70$",
imgurl :"img/ysl.webp" 

}


]

function draw(){
let x= products.map((item)=>{

return`

<div class="card " style="width: 18rem;"  id="product-item" >

  <img src="${ item.imgurl }" class="card-img-top" alt="...">

  <div class="card-body"  id="des-item" >
    <h5 class="card-title">${item.title}</h5>
    <p class="card-text"> price : ${item.price} </p>
    <i class="far fa-heart"></i>
    <a href="#" class="btn btn-primary"    onClick="addtocart(${item.id}) "   >Add TO Cart</a>
  </div> <!-- des-item -->
</div>  <!-- product-item -->

`
}

)

allproducts.innerHTML = x;

}

draw()



let cartproducts = document.querySelector(".carts-products div")

let additem = []

function addtocart(id){

if(!localStorage.getItem("firstname")){ window.location="register.html"}else{   


let choseitem = products.find( (item)=> item.id === id )
cartproducts .innerHTML += `<p> ${choseitem.title} </p>`

let Bofproduct = document.querySelectorAll(".carts-products div p")
let numberofbroduct =document.querySelector("#numberofbroduct")

numberofbroduct.style.display = "block"
numberofbroduct.innerHTML = Bofproduct.length;

additem = [ ...additem , choseitem ]
localStorage.setItem(  "finallyproducts" , JSON.stringify(additem)   )

 }

}




let boxitem = document.querySelector(".carts-products")
shopping.addEventListener("click",  box )


  function box() {

if(boxitem.style.display=="block"){
   boxitem.style.display="none"
  }else{ boxitem.style.display="block"    }
  }


  let productscontainer =document.querySelector("#products")
  let searchbtn = document.querySelector("#comeproduct")
  function displayproducts(list){
allproducts.innerHTML= "";
list.forEach (p=> {
const div = document.createElement("div");
div.classList.add("product");
div.innerHTML =`
<div class="card " style="width: 18rem;"  id="product-item" >

  <img src="${ p.imgurl }" class="card-img-top" alt="...">

  <div class="card-body"  id="des-item" >
    <h5 class="card-title">${p.title}</h5>
    <p class="card-text"> price : ${p.price} </p>
    <i class="far fa-heart"></i>
    <a href="#" class="btn btn-primary"    onClick="addtocart(${p.id}) "   >Add TO Cart</a>
  </div> <!-- des-item -->
</div>  <!-- product-item -->
`;
allproducts.appendChild(div);
}
)
  }

displayproducts(products);
searchbtn.addEventListener( "input" , 
function(){
const keyword=searchbtn.value.toLowerCase();
if( keyword=== ""  ){  displayproducts(products) }else{   
const filtered = products.filter( 
p=>p.title.toLowerCase().includes(keyword)
)
displayproducts(filtered)
}
}
 )

