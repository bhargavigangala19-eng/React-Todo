function Todo({
    tasks,
    handleDragStart,
    handleDragOver,
    handleDrop
}) {
    return (
        <div
            className="column"
            onDragOver={handleDragOver}
            onDrop={(event) => {
                handleDrop(event, "todo");
            }}
        >

            <h2>Todo</h2>

            {tasks
                .filter((task) => task.status === "todo")
                .map((task) => (
                    <div
                        className="task"
                        key={task.id}
                        draggable="true"
                        onDragStart={(event) => {
                            handleDragStart(event, task.id);
                        }}
                    >
                        {task.title}
                    </div>
                ))}

        </div>
    );
}

export default Todo;