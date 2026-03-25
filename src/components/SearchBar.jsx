import { useState } from 'react'

function SearchBar() {
  const [searchText, setSearchText] = useState('')

  // ✅ Handler function — receives event object
  const handleChange = (e) => {
    setSearchText(e.target.value)   // store raw text in state
  }

  // ✅ Clear button handler
  const handleClear = () => {
    setSearchText('')
  }

  return (
    <div style={{
      padding: '30px',
      margin: '20px auto',
      maxWidth: '500px',
      backgroundColor: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid #333'
    }}>

      <h2 style={{ color: '#fff', marginBottom: '20px', textAlign: 'center' }}>
        🔍 Live Search Bar
      </h2>

      {/* Search Input Wrapper */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#2a2a2a',
        borderRadius: '10px',
        border: `1px solid ${searchText ? '#646cff' : '#444'}`,
        padding: '4px 12px',
        transition: 'border 0.3s ease'
      }}>

        {/* Search Icon */}
        <span style={{ fontSize: '18px', marginRight: '10px', color: '#aaa' }}>
          🔍
        </span>

        {/* ✅ The Search Input */}
        <input
          type="text"
          value={searchText}
          onChange={handleChange}             // fires on every keystroke
          placeholder="Search anything..."
          style={{
            flex: 1,
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            fontSize: '16px',
            padding: '10px 0'
          }}
        />

        {/* Clear Button — only shows when there's text */}
        {searchText && (
          <button
            onClick={handleClear}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#aaa',
              cursor: 'pointer',
              fontSize: '18px',
              padding: '4px'
            }}
          >
            ✕
          </button>
        )}

      </div>

      {/* ✅ Live uppercase display — the exercise requirement */}
      <div style={{
        marginTop: '20px',
        padding: '16px',
        backgroundColor: '#2a2a2a',
        borderRadius: '10px',
        minHeight: '56px',
        display: 'flex',
        alignItems: 'center'
      }}>
        {searchText ? (
          <>
            <span style={{ color: '#aaa', fontSize: '13px', marginRight: '10px' }}>
              UPPERCASE:
            </span>
            {/* ✅ .toUpperCase() converts text as you type */}
            <span style={{
              color: '#646cff',
              fontSize: '18px',
              fontWeight: 'bold',
              letterSpacing: '2px'
            }}>
              {searchText.toUpperCase()}
            </span>
          </>
        ) : (
          <span style={{ color: '#555', fontSize: '14px' }}>
            Start typing to see uppercase text...
          </span>
        )}
      </div>

      {/* Character Count */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '12px'
      }}>
        <span style={{ color: '#555', fontSize: '12px' }}>
          {searchText
            ? `✅ Showing results for "${searchText}"`
            : '💡 Type something in the search bar'}
        </span>
        <span style={{ color: '#555', fontSize: '12px' }}>
          {searchText.length} / 50 chars
        </span>
      </div>

    </div>
  )
}

export default SearchBar