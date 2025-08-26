let email = document.querySelector("#email")
let password = document.querySelector("#password")
let loginbtn = document.querySelector("#login")

let getemail = localStorage.getItem("email")
let getpassword = localStorage.getItem("password")

loginbtn.addEventListener( "click", function(p){
p.preventDefault()

    if(password.value==="" || email.value===""){

alert("compelete the data")


    }else{
if(getemail === email.value &&email.value.trim()    &&  getpassword ===password.value&&password.value.trim()){

    function go (){  window.location = "index.html" }
    go()
}else{  alert("something in data wrong")      }

    }





}




 )
