let player = {
    Name : "Henil",
    chips: 145
}

let cards = []
let sum = 0;
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")


let playerEl = document.getElementById("player-el")
playerEl.textContent = player.Name + ": $" + player.chips


function getRandomCard() {
    
    let rendomnumber = Math.floor( Math.random() * 13) + 1
    return rendomnumber
    
    
    if (rendomnumber === 1) {
        return 11
    }
    if (randomnumber > 10) {
        return 10
    }
}    
function StartGame() {
    isAlive = true;
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard,secondCard]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame() {
    cardsEl.textContent = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }
    
    sumEl.textContent = "Sum: " + sum
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message
}


function newCard() {
if (isAlive === true && hasBlackJack === false) {
    let card = getRandomCard()
    sum += card
    cards.push(card)
    renderGame()
}
}
/*
totalRaceTime = 200

function call() {
    return totalRaceTime;
}

call()
console.log(totalRaceTime)

let age = 22
if (age < 21) {
  console.log("you're not enter the club")
} else {
  console.log("welcome")
}

let age1 = 100

if (age1 < 100) {
  console.log("you're not eligible")
} 
else if(age1 === 100) {
  console.log("you got your birthday card from king")
}
else {
  console.log("you got already a Birthday card")
}

// dice function 
function diceRoll() {
let randomnumber = Math.floor( Math.random() * 6) + 1
return randomnumber
}
diceRoll()

*/