import { useState } from 'react'

function TodoList() {

  // ✅ Array of 4 task objects with id, task, and priority
  const [todos, setTodos] = useState([
    {
      id: 1,
      task: 'Learn React fundamentals',
      priority: 'high',
      completed: false
    },
    {
      id: 2,
      task: 'Build a Vite + React app',
      priority: 'high',
      completed: false
    },
    {
      id: 3,
      task: 'Practice useState & props',
      priority: 'medium',
      completed: false
    },
    {
      id: 4,
      task: 'Push code to GitHub',
      priority: 'low',
      completed: false
    }
  ])

  // ✅ Priority color helper
  const getPriorityColor = (priority) => {
    if (priority === 'high')   return '#ff4444'
    if (priority === 'medium') return '#f0a500'
    return '#4caf50'
  }

  return (
    <div style={{
      padding: '30px',
      margin: '20px auto',
      maxWidth: '560px',
      backgroundColor: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid #333'
    }}>

      {/* ━━━━━━━━━━━━━━━━━━━━ Header ━━━━━━━━━━━━━━━━━━━━ */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px'
      }}>
        <h2 style={{ color: '#fff', margin: 0 }}>
          📝 Todo List
        </h2>
        <span style={{
          backgroundColor: '#646cff',
          color: '#fff',
          borderRadius: '20px',
          padding: '4px 12px',
          fontSize: '13px'
        }}>
          {todos.length} tasks
        </span>
      </div>

      <p style={{ color: '#555', fontSize: '13px', marginBottom: '24px' }}>
        Delete button UI — logic coming soon!
      </p>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* Todo Items — .map() turns array into UI elements  */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>

        {todos.map((todo) => (

          // ✅ key prop on the outermost element in map
          // ✅ using todo.id (unique) not index
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#2a2a2a',
              borderRadius: '10px',
              padding: '14px 16px',
              marginBottom: '10px',
              border: '1px solid #333',
              gap: '12px'
            }}
          >

            {/* Left side — task number + task name */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              flex: 1
            }}>

              {/* Task Number Badge */}
              <span style={{
                backgroundColor: '#333',
                color: '#646cff',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                fontWeight: 'bold',
                flexShrink: 0
              }}>
                {todo.id}
              </span>

              {/* Task Name */}
              <span style={{
                color: '#fff',
                fontSize: '15px',
                flex: 1
              }}>
                {todo.task}
              </span>

            </div>

            {/* Right side — priority badge + delete button */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0
            }}>

              {/* Priority Badge */}
              <span style={{
                backgroundColor: 'transparent',
                border: `1px solid ${getPriorityColor(todo.priority)}`,
                color: getPriorityColor(todo.priority),
                borderRadius: '20px',
                padding: '2px 10px',
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {todo.priority}
              </span>

              {/* ✅ Delete Button — UI only for now */}
              <button
                onClick={() => alert(`Delete logic coming soon! Task: "${todo.task}"`)}
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid #ff4444',
                  color: '#ff4444',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  flexShrink: 0
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#ff4444'
                  e.target.style.color = '#fff'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = '#ff4444'
                }}
              >
                🗑 Delete
              </button>

            </div>
          </li>
        ))}
      </ul>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* Footer summary                                    */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div style={{
        marginTop: '20px',
        padding: '12px 16px',
        backgroundColor: '#2a2a2a',
        borderRadius: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '13px',
        color: '#555'
      }}>
        <span>🔴 High: {todos.filter(t => t.priority === 'high').length}</span>
        <span>🟡 Medium: {todos.filter(t => t.priority === 'medium').length}</span>
        <span>🟢 Low: {todos.filter(t => t.priority === 'low').length}</span>
      </div>

    </div>
  )
}

export default TodoList