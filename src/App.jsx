const App = () => {
  const tasks = ['Погладить кота', 'Сделать кофе', 'Посмотреть видос про JSX']

  return (
    <>
      <h1 className="title">To Do List</h1>
      <ul>
        {tasks.map(task => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </>
  )
}

export default App
