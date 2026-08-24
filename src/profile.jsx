export function Profile({ tasks, onClose }) {

    return (
        <div className="profile-overlay">

            <div className="profile-form">

                <button
                    className="close-button"
                    onClick={onClose}
                >
                    X
                </button>

                <h2>My Profile</h2>

                <div className="profile-field">
                    <label>Name</label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                    />
                </div>

                <div className="profile-field">
                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                    />
                </div>

                <div className="profile-field">
                    <label>Contact Number</label>

                    <input
                        type="tel"
                        placeholder="Enter your contact number"
                    />
                </div>

                <h3>My Tasks</h3>

                <div className="profile-tasks">

                    {tasks.length === 0 ? (
                        <p>No tasks added yet.</p>
                    ) : (
                        tasks.map((task) => (
                            <div
                                className="profile-task"
                                key={task.id}
                            >
                                <span>
                                    {task.title}
                                </span>

                                <span>
                                    {task.status}
                                </span>
                            </div>
                        ))
                    )}

                </div>

            </div>

        </div>
    );
}

export default Profile;