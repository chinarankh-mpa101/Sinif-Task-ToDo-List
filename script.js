
const inputText=document.getElementById("hourText")
let ul = document.getElementById("ul")
const button=document.getElementById('btn')



button.addEventListener("click", function () {
    let li=document.createElement("li")
    li.innerText=inputText.value
    li.className='li'



    let deleteButton=document.createElement("button")
    deleteButton.className='silbtn'
    deleteButton.innerHTML = 'SIL'

    deleteButton.addEventListener("click", function (index){
        li.remove(index)
    })
    



li.appendChild(deleteButton)
     ul.append(li)




})

    
