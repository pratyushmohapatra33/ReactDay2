import { useRef, useEffect, useState } from 'react'

function AutoFocusForm() {


  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  })

 
  const fullNameRef = useRef(null)   
  const emailRef    = useRef(null)
  const phoneRef    = useRef(null)
  const messageRef  = useRef(null)

  useEffect(() => {
    fullNameRef.current.focus()     
  }, [])


  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value  
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Form submitted!\n\nName: ${formData.fullName}\nEmail: ${formData.email}`)
  }

  const inputStyle = (ref) => ({
    width: '100%',
    padding: '12px 14px',
    backgroundColor: '#2a2a2a',
    border: '1px solid #444',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border 0.2s ease'
  })

  return (
    <div style={{
      padding: '30px',
      margin: '20px auto',
      maxWidth: '500px',
      backgroundColor: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid #333'
    }}>

    
      <h2 style={{ color: '#fff', marginBottom: '6px', textAlign: 'center' }}>
        📋 Contact Form
      </h2>
      <p style={{
        color: '#646cff',
        fontSize: '13px',
        textAlign: 'center',
        marginBottom: '28px'
      }}>
        ✨ First field is auto-focused on page load using useRef
      </p>

      <form onSubmit={handleSubmit}>

     
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            color: '#aaa',
            fontSize: '13px',
            display: 'block',
            marginBottom: '6px'
          }}>
            Full Name
            <span style={{
              color: '#646cff',
              fontSize: '11px',
              marginLeft: '8px',
              backgroundColor: '#1e1b4b',
              padding: '2px 8px',
              borderRadius: '10px'
            }}>
              auto-focused ✨
            </span>
          </label>
          <input
            ref={fullNameRef}          
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            style={inputStyle()}
            onFocus={(e) => e.target.style.border = '1px solid #646cff'}
            onBlur={(e)  => e.target.style.border = '1px solid #444'}
          />
        </div>

    
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            color: '#aaa',
            fontSize: '13px',
            display: 'block',
            marginBottom: '6px'
          }}>
            Email Address
          </label>
          <input
            ref={emailRef}             
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={inputStyle()}
            onFocus={(e) => e.target.style.border = '1px solid #646cff'}
            onBlur={(e)  => e.target.style.border = '1px solid #444'}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            color: '#aaa',
            fontSize: '13px',
            display: 'block',
            marginBottom: '6px'
          }}>
            Phone Number
          </label>
          <input
            ref={phoneRef}             
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            style={inputStyle()}
            onFocus={(e) => e.target.style.border = '1px solid #646cff'}
            onBlur={(e)  => e.target.style.border = '1px solid #444'}
          />
        </div>

        <div style={{ marginBottom: '28px' }}>
          <label style={{
            color: '#aaa',
            fontSize: '13px',
            display: 'block',
            marginBottom: '6px'
          }}>
            Message
          </label>
          <textarea
            ref={messageRef}            
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows={4}
            style={{
              ...inputStyle(),
              resize: 'vertical'
            }}
            onFocus={(e) => e.target.style.border = '1px solid #646cff'}
            onBlur={(e)  => e.target.style.border = '1px solid #444'}
          />
        </div>

      
        <div style={{ display: 'flex', gap: '12px' }}>

          {/* Submit */}
          <button
            type="submit"
            style={{
              flex: 1,
              backgroundColor: '#646cff',
              color: '#fff',
              border: 'none',
              padding: '12px',
              borderRadius: '8px',
              fontSize: '15px',
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
          >
            Submit Form
          </button>

        
          <button
            type="button"
            onClick={() => fullNameRef.current.focus()}
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              color: '#646cff',
              border: '1px solid #646cff',
              padding: '12px',
              borderRadius: '8px',
              fontSize: '15px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            🎯 Re-focus Name
          </button>

        </div>

      </form>

    </div>
  )
}

export default AutoFocusForm