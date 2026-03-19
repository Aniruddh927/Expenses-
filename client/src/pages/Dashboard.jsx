import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get('/expenses');
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    try {
      const res = await axios.post('/expenses', { title, amount: Number(amount), category });
      setExpenses([res.data, ...expenses]);
      setTitle('');
      setAmount('');
    } catch (err) {
      console.error(err);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`/expenses/${id}`);
      setExpenses(expenses.filter(exp => exp._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="animate-fade-in">
      <header className="nav-header glass-panel flex justify-between items-center mb-6">
        <h1 className="text-gradient">Expenses</h1>
        <div className="flex items-center gap-4">
          <span className="text-secondary">Welcome, {user?.name}</span>
          <button onClick={logout} className="danger-btn">Logout</button>
        </div>
      </header>
      
      <div className="container grid-dashboard">
        {/* Add Expense Panel */}
        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <h2 className="mb-6">Add New Expense</h2>
          <form onSubmit={addExpense} className="flex-col gap-4">
            <input 
              type="text" 
              className="glass-input" 
              placeholder="Expense Title" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
            />
            <input 
              type="number" 
              className="glass-input" 
              placeholder="Amount (₹)" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
            />
            <select 
              className="glass-input" 
              style={{ backgroundColor: 'transparent' }}
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Food" style={{color: '#000'}}>Food & Dining</option>
              <option value="Transport" style={{color: '#000'}}>Transportation</option>
              <option value="Entertainment" style={{color: '#000'}}>Entertainment</option>
              <option value="Utilities" style={{color: '#000'}}>Bills & Utilities</option>
              <option value="Other" style={{color: '#000'}}>Other</option>
            </select>
            <button type="submit" className="glass-button mt-4">Add Expense</button>
          </form>
        </div>

        {/* Expenses List Panel */}
        <div>
          <div className="glass-panel flex justify-between items-center mb-6" style={{ padding: '1.5rem' }}>
            <h2>Total Spent</h2>
            <h2 className="text-gradient" style={{ fontSize: '2rem' }}>₹{total.toFixed(2)}</h2>
          </div>
          
          <div className="expenses-list flex-col">
            {expenses.length === 0 ? (
              <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No expenses logged yet. Add one to see it here!
              </div>
            ) : (
              expenses.map(exp => (
                <div key={exp._id} className="glass-panel expense-card">
                  <div className="flex-col">
                    <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{exp.title}</span>
                    <span className="text-secondary" style={{ fontSize: '0.9rem' }}>{exp.category} • {new Date(exp.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="expense-amount">₹{exp.amount.toFixed(2)}</span>
                    <button onClick={() => deleteExpense(exp._id)} className="danger-btn">✕</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
