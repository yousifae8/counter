
let number = document.getElementById("number")


let count = 0

function inc(){
    count += 1;
    number.innerHTML = count
}



let welcomeEl = document.getElementById("welcome-el")
let username = 'joe'
let greeting = 'welcome back '


let saveEl = document.getElementById('save-el')


function save (){
    let varWithSep = ' '+ count + '  -  '
    saveEl.textContent += varWithSep
    count = 0
    number.textContent = 0

}


welcomeEl.innerText = greeting + username


welcomeEl.innerText += '👋'