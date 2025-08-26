let firstname  = document.querySelector("#firstname")
let lastname = document.querySelector("#lastname")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let register = document.querySelector("#register")

register.addEventListener( "click"  , function(w){
w.preventDefault()
if(firstname.value==="" || lastname.value===""  || email.value===""  || password.value==="" ){

alert("complete the data")

 }else{
localStorage.setItem( "firstname" , firstname.value )
localStorage.setItem( "lastname" , lastname.value )
localStorage.setItem( "email" , email.value )
localStorage.setItem( "password" , password.value )


function go (){

window.location = "login.html"

}
go()

 }





 }  
)