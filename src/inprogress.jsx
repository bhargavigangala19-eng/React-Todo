function InProgress({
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
                handleDrop(event, "inprogress");
            }}
        >

            <h2>In Progress</h2>

            {tasks
                .filter((task) => task.status === "inprogress")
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

export default InProgress;