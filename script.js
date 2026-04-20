// create the variables
const mesagge = document.getElementById("paragraph")
const button = document.getElementById("btn")

// change the text when click it

button.addEventListener("click",() => {
    mesagge.textContent = "hey, you have changed the text"
})

// create the variables 

const show_welcome = document.getElementById("welcome")
const msg_welcome = document.getElementById("w_msg")

// show a mesagge of welcome

show_welcome.addEventListener("click",()=> {
    msg_welcome.style.display = "block"
})

// create the variables

const show_java = document.getElementById("container")
const btn_java = document.getElementById("btnjs")

// show the div where is the all the java interaction if display is none when someone click it if display is not none hide 

btn_java.addEventListener("click",() =>{
    if(show_java.style.display === "none") {
        show_java.style.display = "block"
    }
    else{
        show_java.style.display = "none"
    }
})