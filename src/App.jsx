import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";


import './App.css'
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(false)

  useEffect(() => {
    let localString = localStorage.getItem("todos");
    if (localString) {

      let getTodos = JSON.parse(localStorage.getItem("todos"));
      setTodos(getTodos)
    }
  }, [])

  const saveToLs = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }
  const handleFinished = (e) => {
    setShowFinished(!showFinished)
  }

  const inputHandler = (e) => {
    setTodo(e.target.value);

  }
  const addHandler = (e) => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])

    setTodo("");
    saveToLs()
  }
  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex((item) => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLs()
  }
  let handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id != id;

    })
    setTodos(newTodos)
    saveToLs()
  }

  let handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id);
    setTodo(t[0].todo);

    let newTodos = todos.filter((item) => {
      return item.id != id;

    })
    setTodos(newTodos)
    saveToLs()
  }


  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto mx-3 bg-violet-300 h-[80vh] px-4 py-5 my-8 rounded-md md:w-1/2">
        <h1 className='text-center font-bold text-3xl underline'>iTask- Manage your todos at one place</h1>
        <h2 className='font-bold mb-3 mt-5 text-xl'>Add a Todo</h2>
        <div className="add flex">
          <input type="text" placeholder='Enter a Todo' onChange={inputHandler} value={todo} className='bg-white w-full rounded-md py-1 px-3' />
          <button onClick={addHandler} disabled={todo.length <= 3}
            className='bg-violet-600 disabled:bg-violet-500 hover:bg-violet-900 font-bold rounded-md mx-2 px-2 py-1 text-white'>Save</button>
        </div>

        <input type="checkbox" onChange={handleFinished} checked={showFinished} className='mr-2 my-2' id='show'/>
        <label htmlFor="show">Show Finished Tasks</label>
        <div className='h-[1px] mx-auto bg-black w-[90%] opacity-25 my-3'></div>
        <h2 className='font-bold my-3'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div>No todos to display</div>}
          {todos.map((item) => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-1/2 justify-between my-3">
              <div className='flex gap-5'>
                <input type="checkbox" onChange={handleCheckbox} checked={todo.isCompleted} name={item.id} id="" />
                <span className={item.isCompleted ? "line-through" : ""}>{item.todo} </span>
              </div>

              <div className="buttons flex h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-600 hover:bg-violet-900 font-bold rounded-md mx-1 px-2 py-0.5 text-white'><MdEdit />
                </button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-600 hover:bg-violet-900 font-bold rounded-md mx-1 px-2 py-0.5 text-white'><MdDelete />
                </button>
              </div>
            </div>
          })}

        </div>
      </div>
    </>
  )
}

export default App
