import React, {useState} from 'react'
import './ToDoList.css'

function ToDoList() {
    const [tasks, setTasks] = useState(["eat", "shower", "live"]);
    const [newTask, setNewTask] = useState("");

    const handleInputChange = (event) => {
        setNewTask(event.target.value);
    }

    const handleAddTask = () => {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
        }
        setNewTask("");
    }

    const handleRemoveTask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    const handleMoveTaskUp = (index) => {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index - 1], updatedTasks[index]] =
            [updatedTasks[index], updatedTasks[index - 1]];
            setTasks(updatedTasks);
        }
    }

    const handleMoveTaskDown = (index) => {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index + 1], updatedTasks[index]] =
            [updatedTasks[index], updatedTasks[index + 1]];
            setTasks(updatedTasks);
        }
    }

    return(
        <>
            <div className="container">
                <h2>To-Do-List</h2>
                <div className="to-do-input">
                    <input value={newTask} onChange={handleInputChange} placeholder="Enter the task..."></input>
                    <button onClick={handleAddTask}>Add</button>
                </div>
                <div className="to-do-display">
                    <ol>
                        {tasks.map((task, index) => (
                        <li key={index}>
                            <span className="to-do-display-text">{task}</span>
                            <div className="buttons">
                            <button className="del-button" onClick={() => handleRemoveTask(index)}>Delete</button>
                            <button className="move-button" onClick={() => handleMoveTaskUp(index)}>👆</button>
                            <button className="move-button" onClick={() => handleMoveTaskDown(index)}>👇</button>
                            </div>
                        </li>
                        ))}
                    </ol>
                </div>
            </div>
        </>
    );
}

export default ToDoList