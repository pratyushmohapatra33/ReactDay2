function UserProfile({ username, age, isAdmin = false }) {
  return (
    <div style={{
      border: '1px solid #646cff',
      borderRadius: '12px',
      padding: '20px',
      margin: '10px auto',
      maxWidth: '350px',
      backgroundColor: '#1a1a1a',
      textAlign: 'left'
    }}>

     
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#646cff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        marginBottom: '12px'
      }}>
        {username.charAt(0).toUpperCase()}
      </div>

    
      <h2 style={{ margin: '0 0 8px', color: '#fff' }}>
        {username}
      </h2>

      <p style={{ margin: '4px 0', color: '#aaa' }}>
        🎂 Age: <strong style={{ color: '#fff' }}>{age}</strong>
      </p>

     
      <p style={{ margin: '4px 0' }}>
        Role:{' '}
        <span style={{
          backgroundColor: isAdmin ? '#646cff' : '#2a2a2a',
          color: isAdmin ? '#fff' : '#aaa',
          padding: '2px 10px',
          borderRadius: '20px',
          fontSize: '13px'
        }}>
          {isAdmin ? '👑 Admin' : '👤 User'}
        </span>
      </p>

    </div>
  )
}

export default UserProfile