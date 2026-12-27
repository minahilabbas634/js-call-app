
let addnote=document.querySelector("#add-note")
let formcontainer=document.querySelector(".form-container ")

const form = document.querySelector(".form-container form");


const imageInput = document.querySelector('input[placeholder="https://example.com/photo.jpg"]');

const nameInput = document.querySelector('input[placeholder="Enter full name"]');

const homeTownInput = document.querySelector('input[placeholder="Enter home town"]');

const purposeInput = document.querySelector('input[placeholder="e.g., Quick appointment note"]');

const categoryInputs = document.querySelectorAll('input[name="category"]');

const submitBtn = document.querySelector(".submit-btn");

const closeBtn = document.querySelector(".closeForm");

let upbtn=document.querySelector("#upBtn");

let downbtn=document.querySelector("#downBtn");

const task=[]

 
function savetolocalstorage(obj){
  let oldtask=localStorage.getItem("task")

   if(oldtask===null){
      oldtask=[]

   }else {
      oldtask=JSON.parse(oldtask)

   }
   oldtask.push(obj)
   localStorage.setItem("task",JSON.stringify(oldtask))

}

addnote.addEventListener("click",function(){
formcontainer.style.display="initial"
})
closeBtn.addEventListener("click",function(){
formcontainer.style.display="none"
})

function updatestack(){
   let cards=document.querySelectorAll(".stack .card")

   cards.forEach(function(card,index){
      
      card.style.zIndex=cards.length-index
      card.style.transform=`translateY(${index*10}px ) scale(${1-index*0.02 })`
       if (index < 3) {
            card.style.visibility = "visible";
            card.style.opacity = 1;
        } else {
            card.style.visibility = "hidden";
            card.style.opacity = 0;
        }
   })
}

upbtn.addEventListener("click",function(){
   let stack=document.querySelector(".stack")
let lastchild=stack.lastElementChild
if(lastchild){
   stack.insertBefore(lastchild,stack.firstElementChild)
}
updatestack()
})

downbtn.addEventListener("click",function(){
     let stack=document.querySelector(".stack")
let firstchild=stack.firstElementChild
if(firstchild){
   stack.appendChild(firstchild)
}
updatestack()
})
function createCard(task) {
    if (!task) return; 
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${task.imageUrl}" alt="profile" class="avatar">

        <h2>${task.fullName}</h2>

        <div class="info">
            <span>Home town</span>
            <span>${task.homeTown}</span>
        </div>

        <div class="info">
            <span>Purpose</span>
            <span>${task.purpose}</span>
        </div>

        <div class="buttons">
            <button class="call">
                <i class="ri-phone-line"></i> Call
            </button>

            <button class="msg">Message</button>
        </div>
    `;

    document.querySelector(".stack").appendChild(card);

}
  let oldtask=localStorage.getItem("task")

if(oldtask !==null){
   oldtask=JSON.parse(oldtask)
   oldtask.forEach(function(task){
      createCard(task)
   })
   updatestack()
}
form.addEventListener("submit",function(e){
    
e.preventDefault();

   const image = imageInput.value.trim();
    const name = nameInput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();

 if (!image || !name || !homeTown || !purpose) {
        alert("Please fill all input fields!");
        return;
}

let selectedCategory = document.querySelector('input[name="category"]:checked');
if(!selectedCategory){
alert("select a category")
return;
}



let arr={
   imageUrl:image,
   fullName:name,
   homeTown:homeTown,
   purpose:purpose,
   category:selectedCategory.value
};

savetolocalstorage(arr)
createCard(arr)
console.log("Cards:", document.querySelectorAll(".stack .card").length);
console.log("Fifth card:", document.querySelectorAll(".stack .card")[4]);

updatestack()
form.reset()
formcontainer.style.display="none"
})