function Completed({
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
                handleDrop(event, "completed");
            }}
        >

            <h2>Completed</h2>

            {tasks
                .filter((task) => task.status === "completed")
                .map((task) => (
                    <div
                        className="task"
                        key={task.id}
                        draggable={true}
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

export default Completed;