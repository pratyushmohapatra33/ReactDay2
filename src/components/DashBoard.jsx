import UserProfile from './UserProfile'   

function Dashboard() {


  const users = [
    {
      id: 1,
      username: "Pratyush",
      age: 25,
      isAdmin: true          // boolean true
    },
    {
      id: 2,
      username: "Alice",
      age: 22,
      isAdmin: false         // boolean false
    },
    {
      id: 3,
      username: "Bob",
      age: 28
     
    }
  ]

  return (
    <div style={{ padding: '20px' }}>

      <h1 style={{ textAlign: 'center', color: '#646cff' }}>
        👥 User Dashboard
      </h1>

      <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '30px' }}>
        Showing {users.length} users
      </p>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px'
      }}>
        {users.map((user) => (
          <UserProfile
            key={user.id}
            username={user.username}
            age={user.age}
            isAdmin={user.isAdmin}
          />
        ))}
      </div>

      <hr style={{ margin: '40px 0', borderColor: '#333' }} />

      <h2 style={{ textAlign: 'center', color: '#aaa' }}>
        Same thing, written individually:
      </h2>

      <UserProfile username="Pratyush" age={25} isAdmin={true} />
      <UserProfile username="Alice"    age={22} isAdmin={false} />
      <UserProfile username="Bob"      age={28} />

    </div>
  )
}

export default Dashboard