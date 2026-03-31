import React, { useEffect, useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"
import { useHooks } from './Hooks/UseHooks'
import { IoCloseSharp } from "react-icons/io5";

const App = () => {

  const { tasks, form, getTask, handleKeyUp, createTask, handleSubmit, handleDelete, deleteTask } = useHooks()

  useEffect(() => {

    getTask()

  }, [])

  const taskRender = tasks.map(task => (

    <li className="list-group-item p-2" key={task.id}>

      <div className="view position-relative ">
        <label>{task.title}</label>
        <button className="btn position-absolute top-50 end-0 translate-middle p-0"
          onClick={() => { handleDelete(task.id) }}>
          <IoCloseSharp />
        </button>
      </div>
    </li>

  ))

  return (
    <section className="container col-10 d-flex flex-column justify-content-center mt-5 border border-2 shadow">
      <header className="header text-center p-2">
        <h1>TO DOS</h1>
      </header>

      <form onSubmit={handleSubmit}>
        <input autoFocus={true}
          className="form-control p-2 todo mb-2"
          type="text"
          name="title"
          placeholder="¿Qué falta por hacer?"
          onKeyUp={handleKeyUp}
          required />
      </form>

      <section className="main">
        <ul className="list-group todo-list">

          {taskRender}

        </ul>
      </section>
      <footer className="footer p-2">
        <span className="todo-count">
          <strong>{tasks.filter(task => !task.done).length}</strong> item left
        </span>
      </footer>
    </section>
  )
}

export default App