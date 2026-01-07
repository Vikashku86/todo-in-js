let input = document.querySelector("input")
let btn = document.querySelector("button")
let list = document.querySelector("ul")
let  reset = document.querySelector(".reset")

reset.addEventListener("click",()=>{
    list.textContent =''
})

function call(){
      let todo = input.value
    let item =document.createElement("li")
    item.textContent = todo
 
let del = document.createElement("button")
del.textContent="delete"
item.append(del)

    list.append(item)
    input.value = ""

    del.addEventListener("click",()=>{
        item.remove()
    })
}

btn.addEventListener("click",()=>{
    if(input.value!=""){
        call()
    }
})

input.addEventListener("keydown",(e)=>{
    if(e.key == "Enter" && input.value!=""){
        call()
    }
})

