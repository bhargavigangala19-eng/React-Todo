function Review({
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
                handleDrop(event, "review");
            }}
        >

            <h2>Review</h2>

            {tasks
                .filter((task) => task.status === "review")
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

export default Review;