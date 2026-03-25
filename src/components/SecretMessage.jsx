import { useState } from 'react'

function SecretMessage() {

  // ✅ checkbox state — false means unchecked by default
  const [isChecked, setIsChecked] = useState(false)

  // ✅ handler for checkbox change
  const handleCheckbox = (e) => {
    setIsChecked(e.target.checked)   // .checked not .value for checkboxes!
  }

  return (
    <div style={{
      padding: '30px',
      margin: '20px auto',
      maxWidth: '500px',
      backgroundColor: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid #333',
      textAlign: 'center'
    }}>

      <h2 style={{ color: '#fff', marginBottom: '8px' }}>
        🔐 Secret Message
      </h2>
      <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '28px' }}>
        Check the box to reveal the secret message
      </p>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* Checkbox Row                              */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <label style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        cursor: 'pointer',
        marginBottom: '28px'
      }}>
        <input
          type="checkbox"
          checked={isChecked}           // ✅ controlled checkbox
          onChange={handleCheckbox}     // ✅ fires when checked/unchecked
          style={{
            width: '20px',
            height: '20px',
            cursor: 'pointer',
            accentColor: '#646cff'      // purple checkbox color
          }}
        />
        <span style={{ color: '#fff', fontSize: '16px' }}>
          I agree to reveal the secret
        </span>
      </label>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* Method 1 — Logical && (show or nothing)  */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div style={{ marginBottom: '16px' }}>
        <p style={{ color: '#555', fontSize: '12px', marginBottom: '8px' }}>
          Method 1 — Logical &&
        </p>

        {isChecked && (
          <div style={{
            backgroundColor: '#1e1b4b',
            border: '1px solid #646cff',
            borderRadius: '12px',
            padding: '20px',
          }}>
            <p style={{ fontSize: '24px', marginBottom: '8px' }}>🤫</p>
            <p style={{ color: '#a78bfa', fontWeight: 'bold', fontSize: '16px' }}>
              The secret password is: <code>React🚀Rocks</code>
            </p>
          </div>
        )}
      </div>

      <hr style={{ borderColor: '#333', margin: '20px 0' }} />

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* Method 2 — Ternary (show this OR that)   */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div>
        <p style={{ color: '#555', fontSize: '12px', marginBottom: '8px' }}>
          Method 2 — Ternary ⭐
        </p>

        {isChecked ? (
          // ✅ shown when checkbox IS checked
          <div style={{
            backgroundColor: '#1a2e1a',
            border: '1px solid #4caf50',
            borderRadius: '12px',
            padding: '20px',
            transition: 'all 0.3s ease'
          }}>
            <p style={{ fontSize: '24px', marginBottom: '8px' }}>🎉</p>
            <p style={{ color: '#4caf50', fontWeight: 'bold', fontSize: '16px' }}>
              You unlocked it! The answer to life is <code>42</code> 🌌
            </p>
          </div>
        ) : (
        
          <div style={{
            backgroundColor: '#2a2a2a',
            border: '1px dashed #555',
            borderRadius: '12px',
            padding: '20px',
          }}>
            <p style={{ fontSize: '24px', marginBottom: '8px' }}>🔒</p>
            <p style={{ color: '#555', fontSize: '14px' }}>
              Message is locked. Check the box above to reveal.
            </p>
          </div>
        )}
      </div>

      <p style={{
        marginTop: '20px',
        fontSize: '13px',
        color: isChecked ? '#4caf50' : '#ff4444'
      }}>
        {isChecked ? '✅ Checkbox is checked' : '❌ Checkbox is unchecked'}
      </p>

    </div>
  )
}

export default SecretMessage