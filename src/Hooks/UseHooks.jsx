import App from "../App";
import { useState } from "react";

const API = 'http://localhost:3000/tareas'

export function useHooks() {

    const [tasks, setTask] = useState([]);
    const [form, setForm] = useState([{
        title: "",
        id: 0
    }])


    const getTask = () => {

        fetch(API, {
            method: 'GET',
            headers: {
                "Content-Type": "application/json"
            }
        })

            .then((response) => {
                console.log(response);
                return response.json()
            })

            .then((datos) => {
                console.log(datos)
                setTask(datos)
            })

    };

    const createTask = (noticia) => {

        fetch(API, {

            method: "POST",
            body: JSON.stringify(noticia),
            headers: {
                "Content-Type": "application/json"
            }

        })

            .then((response) => {
                if (response === 404) throw Error("La pagina a la que esta tratando de acceder no existe")
                return response.json()
            })

            .then((datos) => {
                console.log(datos)
                setTask((task) => [...task, datos])

            })

            .catch((error) => console.log(error.message))
    }

    const deleteTask = (id) => {
        fetch(`${API}/${id}`, {
            method: 'DELETE',
            headers: {
                "Content-Type": 'application/json'
            }
        })
            .then((response) => {
                console.log(response)
                return response.json()
            })
            .then((datos) => {
                console.log(datos)

                setTask((tasks) => tasks.filter((task) => task.id !== id))
            })
            .catch((error) => console.log(error.message))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(form)
        createTask(form)
        setForm({ title: "", id: 0 })
    }

    const handleKeyUp = (e) => {

        if (e.key !== 'Enter' && e.target !== '') {
            setForm({
                ...form,
                title: e.target.value
            })
        }
    }

    const handleDelete = (id) => {
        console.log(id)
        deleteTask(id);
    }



    return {
        tasks,
        form,
        getTask,
        createTask,
        deleteTask,
        handleSubmit,
        handleKeyUp,
        handleDelete

    }

}
