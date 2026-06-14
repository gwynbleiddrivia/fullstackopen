const App = () => {
  const now = new Date()
  const a = 10
  const b = 20  
  console.log("Hello from component")
  return (
    <div>
      <Hello/>
      <p>
        Hello World, it is {now.toString()}
      </p>
      <p>{a} + {b} = {a + b}</p>
    </div>
  )
}



const Hello = () => {
  return (
    <div>
      <p>
        Hello World, it is {new Date().toString()}
      </p>
    </div>
  )
}

export default App