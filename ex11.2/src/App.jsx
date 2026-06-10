import { useState } from 'react'
import './App.css'

function App() {
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [operator, setOperator] = useState('+')
  const [result, setResult] = useState('')

  const handleCompute = (e) => {
    e.preventDefault()

    const num1 = parseFloat(first)
    const num2 = parseFloat(second)

    let res = 0
    switch (operator) {
      case '+': res = num1 + num2; break;
      case '-': res = num1 - num2; break;
      case '*': res = num1 * num2; break;
      case '/': 
        res = num2 !== 0 ? num1 / num2 : 'Cannot divide by 0'; 
        break;
      default: res = '';
    }
    setResult(res)
  }

  return (
    <div className="calculator-container">
      <form onSubmit={handleCompute} className="calculator-form">
        
        <label>First:</label>
        <input 
          type="number" 
          value={first} 
          onChange={(e) => setFirst(e.target.value)} 
          className="calculator-input"
        />

        <label>Second:</label>
        <input 
          type="number" 
          value={second} 
          onChange={(e) => setSecond(e.target.value)} 
          className="calculator-input"
        />

        <label>Operator:</label>
        <div>
          <select 
            value={operator} 
            onChange={(e) => setOperator(e.target.value)}
            className="calculator-input"
          >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
          </select>
        </div>

        <span></span>
        <div>
          <button type="submit" className="compute-button">
            Compute
          </button>
        </div>

        <label>Result:</label>
        <input 
          type="text" 
          value={result} 
          readOnly 
          className="result-input"
        />

      </form>
    </div>
  )
}

export default App