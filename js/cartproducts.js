
let allproducts = document.querySelector("#products")

let finallyproducts = localStorage.getItem("finallyproducts")


if( finallyproducts  ){

    let item =JSON.parse(finallyproducts)
    drawpro (item)
}

function drawpro(products){
let c = products.map((item)=>{

return`
<div class="card " style="width: 18rem;"  id="cart-card" >

  <img src="${ item.imgurl }" class="card-img-top" alt="...">

  <div class="card-body"  id="card-info" >
    <h5 class="card-title">${item.title}</h5>
    <p class="card-text"> price : ${ parseFloat(item.price) * (item.quantity || 1) }$ </p>
    <i class="far fa-heart"></i>
  
  </div> <!-- des-item -->

<div class="actions">
<button class="decrease"   onclick = "changequantity(${item.id} , '-'  )   "   > - </button>
<span class="quantity">   ${item.quantity || 1}  </span>
<button class="increase"      onclick = "changequantity(${item.id} , '+'  )   "        >   +  </button>

<button class="remove-btn"    onClick="remove(${item.id}) "    > Remove Frome Cart </button>
</div>  



</div>  <!-- product-item -->

`


}   

)


allproducts.innerHTML = c;

}






let totalp=document.querySelector(".totalprice div")

let pluse = document.querySelector(".increase ")
let minuse = document.querySelector(".decrease ")
let number9 = document.querySelector(".quantity")


function calc(){
  let bigbrice = 0
  let fillproducts =    JSON.parse( localStorage.getItem("finallyproducts" ))  
  
  fillproducts.forEach(
function(item){
  if(!item.quantity) item.quantity=1;
bigbrice += parseFloat(item.price)*item.quantity

}
)

totalp.innerHTML=bigbrice

}
calc()





function changequantity(id, action) {
  let products = JSON.parse(localStorage.getItem("finallyproducts")) || [];
  let product = products.find(p => p.id === id);

  if (product) {
    if (!product.quantity) product.quantity = 1;

    if (action === "+") {
      product.quantity += 1;
    } else if (action === "-" && product.quantity > 1) {
      product.quantity -= 1;
    }
  }

  localStorage.setItem("finallyproducts", JSON.stringify(products));
  drawpro(products);
  calc();
}

function remove(id) {
  let products = JSON.parse(localStorage.getItem("finallyproducts")) || [];
  products = products.filter(p => p.id !== id);
  localStorage.setItem("finallyproducts", JSON.stringify(products));
  drawpro(products);
  calc();
}

