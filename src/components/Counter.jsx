import { useState } from 'react'

function Counter() {

  const [count, setCount] = useState(0)   // start at 0

  const handleIncrement = () => {
    setCount(prev => prev + 1)
  }

 
  const handleDecrement = () => {
    if (count === 0) return              
    setCount(prev => prev - 1)
  }

  
  const handleReset = () => {
    setCount(0)
  }

  const getCountColor = () => {
    if (count === 0) return '#aaa'      
    if (count < 5)  return '#646cff'    
    if (count < 10) return '#f0a500'   
    return '#4caf50'                   
  }

  return (
    <div style={{
      border: '1px solid #333',
      borderRadius: '16px',
      padding: '40px',
      margin: '20px auto',
      maxWidth: '350px',
      backgroundColor: '#1a1a1a',
      textAlign: 'center'
    }}>

      <h2 style={{ color: '#fff', marginBottom: '8px' }}>
        🔢 Counter App
      </h2>

      <p style={{ color: '#aaa', marginBottom: '24px', fontSize: '14px' }}>
        Counter cannot go below 0
      </p>

      {/* Count Display */}
      <div style={{
        fontSize: '80px',
        fontWeight: 'bold',
        color: getCountColor(),
        marginBottom: '32px',
        transition: 'color 0.3s ease'
      }}>
        {count}
      </div>

      
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>

    
        <button
          onClick={handleDecrement}
          disabled={count === 0}          
          style={{
            backgroundColor: count === 0 ? '#2a2a2a' : '#ff4444',
            color: count === 0 ? '#555' : '#fff',
            border: 'none',
            padding: '12px 20px',
            borderRadius: '8px',
            fontSize: '20px',
            cursor: count === 0 ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            minWidth: '60px'
          }}
        >
          −
        </button>

    
        <button
          onClick={handleReset}
          style={{
            backgroundColor: '#333',
            color: '#fff',
            border: '1px solid #555',
            padding: '12px 20px',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            minWidth: '60px'
          }}
        >
          Reset
        </button>

    
        <button
          onClick={handleIncrement}
          style={{
            backgroundColor: '#4caf50',
            color: '#fff',
            border: 'none',
            padding: '12px 20px',
            borderRadius: '8px',
            fontSize: '20px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            minWidth: '60px'
          }}
        >
          +
        </button>

      </div>

      
      <p style={{
        marginTop: '24px',
        color: '#aaa',
        fontSize: '13px',
        minHeight: '20px'
      }}>
        {count === 0 && '⚠️ Cannot go below zero'}
        {count >= 10 && '🎉 Reached 10 or more!'}
      </p>

    </div>
  )
}

export default Counter