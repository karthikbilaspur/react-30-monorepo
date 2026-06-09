import { useState } from 'react'

type Expense = {
  id: number
  desc: string
  amount: number
  type: 'income' | 'expense'
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')

  const addExpense = (type: 'income' | 'expense') => {
    if (!desc || !amount) return
    setExpenses([
      ...expenses,
      { id: Date.now(), desc, amount: Number(amount), type }
    ])
    setDesc('')
    setAmount('')
  }

  const total = expenses.reduce(
    (sum, e) => (e.type === 'income' ? sum + e.amount : sum - e.amount),
    0
  )

  return (
    <div className="app">
      <h1>Day 03 - Expense Tracker</h1>
      <h2>Balance: ${total.toFixed(2)}</h2>
      
      <div className="input-row">
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description"
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />
      </div>
      
      <div className="btn-row">
        <button onClick={() => addExpense('income')}>+ Income</button>
        <button onClick={() => addExpense('expense')}>- Expense</button>
      </div>

      <ul>
        {expenses.map((e) => (
          <li key={e.id} className={e.type}>
            {e.desc}: ${e.amount.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  )
}