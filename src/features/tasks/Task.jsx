
import { useSelector, useDispatch } from "react-redux";
import { fetchTasks, statusButtonPresses } from "./taskSlice";
import { useEffect } from "react";

export default function Task() {
    const dispatch = useDispatch();
    const {tasks, status, error} = useSelector(state => state.tasks);

    useEffect(() => {
        dispatch(fetchTasks());
    }, []);

    return (
        <div>
            {status === "loading" && <p>Loading...</p>}
            {error && <p>{error}</p>}
        {
            tasks.map((element, index) => (
                <div key={index}>
                <h3>{element.date}</h3>
                <ul>
                {
                    element.tasks.map((task, index) => (
                        <li key={index}>
                            {task.task} <button onClick={() => dispatch(statusButtonPresses(task.taskId))}>{task.taskStatus}</button>
                        </li>
                    ))
                }
                </ul>
                </div>
            ))
        }
        </div>
    );
}