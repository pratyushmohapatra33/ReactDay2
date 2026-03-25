import { useState } from 'react'

function LightSwitch() {

 
  const [isOn, setIsOn] = useState(false)  

  return (
    <div style={{
      backgroundColor: isOn ? '#fffde7' : '#1a1a1a', 
      border: `2px solid ${isOn ? '#ffd600' : '#444'}`,
      borderRadius: '16px',
      padding: '40px',
      margin: '20px auto',
      maxWidth: '300px',
      textAlign: 'center',
      transition: 'all 0.3s ease'         
    }}>

    
      <div style={{ fontSize: '60px', marginBottom: '16px' }}>
        {isOn ? '💡' : '🌑'}
      </div>

      <h2 style={{ color: isOn ? '#333' : '#fff', marginBottom: '20px' }}>
        Light is <span style={{ color: isOn ? '#ffd600' : '#646cff' }}>
          {isOn ? 'ON' : 'OFF'}
        </span>
      </h2>

      <button
        onClick={() => setIsOn(!isOn)}       
        style={{
          backgroundColor: isOn ? '#ffd600' : '#646cff',
          color: isOn ? '#333' : '#fff',
          border: 'none',
          padding: '10px 30px',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
      >
        Turn {isOn ? 'OFF' : 'ON'}
      </button>

    </div>
  )
}

export default LightSwitch