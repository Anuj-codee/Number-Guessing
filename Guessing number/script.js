let random=parseInt(Math.random()*100+1)

let submit=document.querySelector('#submit')
let user_input=document.querySelector('#guessfield')
let guessslot=document.querySelector('.guesses')
let remaining=document.querySelector('.lastresult')
let low_or_high=document.querySelector('.low_or_high')
let startover=document.querySelector('.resultparas')

let p=document.createElement('p')

let prevguess=[]
let numguess=1

let playgame=true

if(playgame){
    submit.addEventListener('click',function(e){
        e.preventDefault()
        const guess=parseInt(user_input.value)
        //console.log(guess)
        validateGame(guess)
    })
}

function validateGame(guess){
    if(isNaN(guess)){
        alert("Enter a Valid Number")
    }
    else if(guess<1){
        alert("Enter a numbre greater than 1")
    }
    else if(guess>100){
        alert("Enter a number less than 100")
    }
    else{
        prevguess.push(guess)
        if(numguess === 11){
            displayGuess(guess)
            displayMessage(`Game over.Random number was ${random}`)
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess===random){
        displayMessage(`You guessed it right!`)
        endgame()
    }
    else if(guess<random){
        displayMessage(`Number is too low`)
    }
    else if(guess>random){
        displayMessage(`Number is too high`)
    }
}

function displayGuess(guess){
    user_input.value ='';
    guessslot.innerHTML += `${guess},`;
    numguess++
    remaining.innerHTML=`${11-numguess}`;
}

function displayMessage(message){
    low_or_high.innerHTML = `<h3> ${message} </h3>`;
}

function endgame(){
    user_input.value='';
    user_input.setAttribute('disabled','')
    p.classList.add('button')
    p.innerHTML=`<h3 id="newGame">Start new Game</h3>`
    startover.appendChild(p)
    playgame=false
    newGame()
}

function newGame(){
    const newGameButton=document.querySelector(`#newGame`)
    newGameButton.addEventListener(`click`,function(e){
        random=parseInt(Math.random()*100+1)
        prevguess=[]
        numguess=1
        low_or_high.innerHTML=''
        guessslot.innerHTML=''
        remaining.innerHTML=`${11-numguess}`
        user_input.removeAttribute('disabled')
        startover.removeChild(p)

        playgame=true
    })
}