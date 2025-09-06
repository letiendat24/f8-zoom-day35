import { useState } from "react";
import styles from "./Todo.module.scss";
let uniqueId = 0;
function Todo() {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [completed, setCompleted] = useState(0);


    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setTasks([...tasks, {
                id: ++uniqueId,
                text: inputValue,
                completed: false
            }]);
            setInputValue("");
            // setStateSum(stateSum + 1);
        };
    };

    const handleDelete = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    }
    const handleCompleted = (id) => {
        setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
        setCompleted(completed + 1);
    }
    return (
        <div className={styles["todo-page"]}>
            <div className={styles["todo-container"]}>
                <h1 className={styles["todo-title"]}>Todo App</h1>
                <form className={styles["todo-input"]} onSubmit={handleSubmit}>
                    <input
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="Text new task..."
                    />
                    <button type="submit">Add</button>
                </form>
                {tasks.length === 0 ? (<p>Chưa có Task nào</p>)
                    : (
                        <ul className={styles["todo-list"]}>
                            {tasks.map((task) => (
                                <li className={styles["todo-item"]} key={task.id} >
                                    <input type="checkbox" onClick={() => handleCompleted(task.id)} />
                                    <span className={styles["task-text"]} style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.text}</span>
                                    <button className={styles["delete-btn"]} onClick={() => handleDelete(task.id)}>Xóa</button>
                                </li>
                            ))}
                        </ul>
                    )
                }


                <div className={styles["todo-stats"]}>
                    Tổng: <span>{tasks.length}</span> task(s),
                    Hoàn thành: <span>{tasks.filter(task => task.completed).length}</span> task(s),
                    Còn lại: <span>{tasks.filter(task => !task.completed).length}</span> task(s)
                </div>
            </div>
        </div>
    )
}
export default Todo;