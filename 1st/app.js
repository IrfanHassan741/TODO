var input=document.querySelector("#input")
var card=document.querySelector("#card")
var age=document.querySelector("#age")
 var email =document.querySelector("#email")
 var phone =document.querySelector("#phone")
function foo() {
    if (!input.value||!age.value||!email.value||!phone.value) {
        return alert("Please fill the Field...")
    
    }
    var objArr={
      name:input.value,
      age:age.value,
      email:email.value,
      phone:phone.value
    }
  var getInfo=JSON.parse(localStorage.getItem("key"))



  if(getInfo==null){
    var arr=[objArr]
    localStorage.setItem("key",JSON.stringify(arr))
  }else{
    getInfo.push(objArr)
    localStorage.setItem("key",JSON.stringify(getInfo))
  }
   great()
  //  input.value=""
  //  age.value=""
  //  email.value=""
  //  phone.value=""
   
}

function great() {
    var get=JSON.parse(localStorage.getItem("key"))
   card.innerHTML=""
   if (get==null) {
    return alert("Not Found!")
   }
   for(var i=0;i<get.length;i++){
    card.innerHTML+=`  <div class="profile-card">
    <img src="https://picsum.photos/${i+1}00/${i}00" alt="Profile Photo" class="avatar">
    <h2>${get[i].name}</h2>
    <p><strong>Age:</strong> ${get[i].age}</p>
    <p><strong>Email:</strong>${get[i].email}</p>
    <p><strong>Phone:</strong>${get[i].phone}</p>
  </div>
    `}
   }
  //  Delete() 
// }
function Delete() {
  var get=JSON.parse(localStorage.getItem("key"))
  get=[]
  localStorage.setItem("key",JSON.stringify(get))
  great()
}