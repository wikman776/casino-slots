import seven from '../../assets/symbols/seven.png'
import bar from '../../assets/symbols/bar.png'
import bell from '../../assets/symbols/bell.png'
import cherry from '../../assets/symbols/cherry.png'
import coconut from '../../assets/symbols/coconut.png'
import melon from '../../assets/symbols/melon.png'
import pear from '../../assets/symbols/pear.png'
import './PayTable.css'
import '../../App.css'

export const payTable = [
    { combo: [seven, seven, seven], multiplier: 80 },
    { combo: [bar, bar, bar], multiplier: 50 },
    { combo: [bell, bell, bell], multiplier: 30 },
    { combo: [coconut, coconut, coconut], multiplier: 10 },
    { combo: [pear, pear, pear], multiplier: 8 },
    { combo: [melon, melon, melon], multiplier: 6 },
    { combo: [cherry, cherry, cherry], multiplier: 4 },

    { combo: [cherry, cherry, null], multiplier: 2 },
    { combo: [cherry, null, null], multiplier: 1 }
  ]

export function getWinningRow(middleSymbols) {
return payTable.find(row => row.combo.every((symbol, index) => symbol === null || symbol === middleSymbols[index]))
}

function PayTable({ bet }) {
  return (

    <div className="payTable">

      <h1 className="payTableHeader">Win Multiplier</h1>
       {/* paytable.map går igenom arrayen paytable */}
      {payTable.map((row, index) => (
        <div className="payRow" key={index}>{/* ny pay row tillverkas */}
          <div className="paySymbols">
            {/* row.combo.map loopar igenom symbolerna i en row */}
            {row.combo.map((symbol, symbolIndex) =>
              symbol === null ? (<div className="emptySymbol" key={symbolIndex}></div>) 
              : 
              (<img key={symbolIndex} src={symbol} alt="pay symbol" /> )
            )}
          </div>
            {/* tar multiplier siffran ur row */}
          <span>{row.multiplier * bet}.00</span>
        </div>
      ))}
    </div>
  )
}

export default PayTable