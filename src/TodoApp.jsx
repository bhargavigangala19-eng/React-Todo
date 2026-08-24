import { useState } from "react";

import Todo from "./todo";
import InProgress from "./inprogress";
import Review from "./Review";
import Completed from "./completed";
import Profile from "./profile";

function TodoApp() {

    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState("");
    const [showProfile, setShowProfile] = useState(false);

    function addTask() {

        if (taskInput.trim() === "") {
            return;
        }

        const newTask = {         
            id: Date.now(),
            title: taskInput,
            status: "todo"
        };

        setTasks((previousTasks) => [
            ...previousTasks,
            newTask      
        ]);

        setTaskInput("");
    }

    function handleDragStart(event, taskId) {

        event.dataTransfer.effectAllowed = "move";

        event.dataTransfer.setData(
            "taskId",
            taskId.toString()
        );
    }

    function handleDragOver(event) {

        event.preventDefault();

        event.dataTransfer.dropEffect = "move";
    }

    function handleDrop(event, newStatus) {

        event.preventDefault();

        const taskId = Number(
            event.dataTransfer.getData("taskId")
        );

        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === taskId
                    ? {
                        ...task,
                        status: newStatus
                    }
                    : task
            )
        );
    }

    return (
        <div>

            <h1>Todo App</h1>

            

           <button
    className="profile-button"
    onClick={() => {
        setShowProfile(true);
    }}
>
    Profile
</button>

           

            <input
                type="text"
                placeholder="Enter Task"
                value={taskInput}
                onChange={(event) => {
                    setTaskInput(event.target.value);
                }}
            />

            <button
                type="button"
                onClick={addTask}
            >
                Add
            </button>

        

            {showProfile && (
                <Profile
                    tasks={tasks}
                    onClose={() => {
                        setShowProfile(false);
                    }}
                />
            )}

           

            <div className="columns">

                <Todo
                    tasks={tasks}
                    handleDragStart={handleDragStart}
                    handleDragOver={handleDragOver}
                    handleDrop={handleDrop}
                />

                <InProgress
                    tasks={tasks}
                    handleDragStart={handleDragStart}
                    handleDragOver={handleDragOver}
                    handleDrop={handleDrop}
                />

                <Review
                    tasks={tasks}
                    handleDragStart={handleDragStart}
                    handleDragOver={handleDragOver}
                    handleDrop={handleDrop}
                />

                <Completed
                    tasks={tasks}
                    handleDragStart={handleDragStart}
                    handleDragOver={handleDragOver}
                    handleDrop={handleDrop}
                />

            </div>

        </div>
    );
}

export default TodoApp;