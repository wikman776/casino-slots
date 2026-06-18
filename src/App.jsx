import { useState } from 'react'//hämtar react funktionen som heter useState
import './App.css'
import PayTable, { payTable, getWinningRow } from './components/Pay-Table/PayTable'
import pear from './assets/symbols/pear.png'
import bar from './assets/symbols/bar.png'
import bell from './assets/symbols/bell.png'
import cherry from './assets/symbols/cherry.png'
import coconut from './assets/symbols/coconut.png'
import melon from './assets/symbols/melon.png'
import seven from './assets/symbols/seven.png'

import winSound from './assets/sounds/win.wav'

//main.jsx kär den fär funktionen
function App() {
  console.log("App renderades")

  const symbols = [ pear, bar, bell, cherry, coconut, melon, seven]

  const [reels, setReels] = useState([[cherry, pear, bell],[bar, cherry, coconut],[melon, seven, coconut]])
  const [message, setMessage] = useState('') //meddelandet som berättar ifall du vunnit eller inte
  const [credits, setCredits] = useState(100) 
  const [bet, setBet] = useState(1) 
  const [isSpinning, setIsSpinning] = useState(false) //state för att hålla koll på ifall reelsen spinnar

  function getRandomSymbol() {
    //random ger random number från 0 till 1, sedan multiplicerar man det med symbol arrayens length
    // och till sist tar man bort decimalerna med math.floor
    const randomIndex = Math.floor(Math.random() * symbols.length)
    return symbols[randomIndex]
  }

  function getRandomReel() {
  const reelSymbols = []

  while (reelSymbols.length < 3) {
    const symbol = getRandomSymbol()

    if (!reelSymbols.includes(symbol)) {
      reelSymbols.push(symbol)
    }
  }

  return reelSymbols
  }

  function increaseBet() { if (bet < credits && bet < 10) { setBet(bet + 1) }}

  function decreaseBet() { if (bet > 1) { setBet(bet - 1)}  }

  function maxBet() { if (credits >= 10) { setBet(10) } else { setBet(credits) } }

  function minBet() { setBet(1) }

  function playWinSound() { const audio = new Audio(winSound); audio.play()} 

  function spin() {

  if (isSpinning) return

  if (credits < bet) { setMessage('Not enough credits!'); return }

  setIsSpinning(true)
  setMessage('Spinning...')

  setTimeout(() => { const newReels = [getRandomReel(), getRandomReel(), getRandomReel()] 
  setReels(newReels)

  const middleSymbols = [newReels[0][1], newReels[1][1], newReels[2][1]]
  const winningRow = getWinningRow(middleSymbols)

  if (winningRow) {
    const winnings = bet * winningRow.multiplier

    setCredits(credits - bet + winnings)
    setMessage(`You won! +${winnings} credits`)
    playWinSound()
  } else {
    setCredits(credits - bet)
    setMessage(`Try again! -${bet} credits`)
  }
  setIsSpinning(false)
}, 800)
}
  

  //return är det som du vill att skall visas på skärmen. "state in -> UI out"
  //man använder className istället för class i react
  return (
    <>
      <div className="gameContainer">

      <PayTable bet={bet} />

      <h1 id="header">Casino Slots</h1>
      <p className="resultShower credits">Credits: {credits}</p>
      <p className="resultShower resultMsg">{message}</p>
      
      <div className={`reels ${isSpinning ? 'spinning' : ''}`}>
      {reels.map((reel, reelIndex) => (
        <div className="reel" key={reelIndex}>

          {reel.map((symbol, symbolIndex) => (
            <img
              key={symbolIndex}
              className="symbolImage"
              src={symbol}
              alt="slot symbol"
            />
          ))}
        </div>
      ))}
      </div>

      <div className="controlsArea"> 

      <div className="betControls">
      <button className="betButton" onClick={maxBet} disabled={isSpinning}>MAX</button>
      <button className="betButton inceaseBetBtn" onClick={increaseBet} disabled={isSpinning}></button>
      <p className="betDisplay">{bet}</p>
      <button className="betButton decreaseBetBtn" onClick={decreaseBet} disabled={isSpinning}></button>
      <button className="betButton" onClick={minBet} disabled={isSpinning}>MIN</button>
      </div>

      <button className="betButton spinBtn" onClick={spin} disabled={isSpinning}>Spin</button>
      </div>

      </div>
      
    </>
  )
}

export default App