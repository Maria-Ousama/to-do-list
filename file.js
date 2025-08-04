let enter=document.querySelector(".typingtext");
let container= document.querySelector(".container");
let list=document.querySelector(".list");
enter.addEventListener("keydown",function(event){
if(event.key==="Enter"|| event.key==='change' || event.key==='blur'){
list.innerHTML+=
`<div class="listitem">
       <div class="circle"></div>
       <span class="typingtext">${enter.value}</span>
       <img src="images/icon-cross.svg">
       
  </div>

  `
  
    list.scrollTop=list.scrollHeight;
  localStorage.setItem("todolist",list.innerHTML);
  enter.value='';
   
};

});


function showData(){
    let test=localStorage.getItem("todolist")
    if(test!==''){
        list.innerHTML=test;
    }else{
        list.innerHTML='';
    }
}
showData();

list.addEventListener("click",function(event){
   let bela= event.target.closest(".typingtext");
   if(bela){
   if(bela.style.textDecoration=="line-through"){
    bela.style.textDecoration='none';}
    else{
bela.style.textDecoration="line-through";
    };
    localStorage.setItem("todolist",list.innerHTML);}
});

let active=document.querySelector(".active");

active.addEventListener("click",function(){
    list.innerHTML=localStorage.getItem("todolist");
    let items=document.querySelectorAll(".listitem");
    items.forEach(function(item){
        let text=item.querySelector(".typingtext");
        if(text.style.textDecoration==="line-through"){
        item.nextElementSibling?.remove();
        item.remove();}
    })
    
    
})





let clear=document.querySelector(".right");

clear.addEventListener("click",function(){
    list.innerHTML=localStorage.getItem("todolist");
    let items=document.querySelectorAll(".listitem");
    items.forEach(function(item){
        let text=item.querySelector(".typingtext");
        if(text.style.textDecoration==="line-through"){
        item.nextElementSibling?.remove();
        item.remove();}
    })
    localStorage.setItem("todolist", list.innerHTML);
})


let completed=document.querySelector(".completed");

completed.addEventListener("click",function(){
    list.innerHTML=localStorage.getItem("todolist");
    let items=document.querySelectorAll(".listitem");
    items.forEach(function(item){
        let text=item.querySelector(".typingtext");
        if(text.style.textDecoration !== "line-through"){
           item.nextElementSibling?.remove();
             item.remove();}
        else{

        }
            
        
    })

});


let all=document.querySelector(".all");
all.addEventListener("click",function(){
    list.innerHTML=localStorage.getItem("todolist");
});


list.addEventListener("click",function(event){
if(event.target.tagName=="IMG"){
    let btn=event.target.closest(".listitem");
    
    btn.remove();
    localStorage.setItem("todolist",list.innerHTML)
    
};
});

window.onload=function(){
    enter.focus();
};

