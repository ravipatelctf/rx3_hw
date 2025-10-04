
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
    const response = await axios.get("https://task-list-hw-server-student-neog-ca.replit.app/tasks");
    return response.data
})

export const taskSlice = createSlice({
    name: "tasks",
    initialState: {
        tasks: [],
        status: "idle",
        error: null
    },
    reducers: {
        statusButtonPresses: (state, action) => {
            for (const day of state.tasks) {
                const taskIndex = day.tasks.findIndex((item) => item.taskId === action.payload);
                if (taskIndex !== -1) {
                    const task = day.tasks[taskIndex];
                    task.taskStatus =
                        task.taskStatus === "Completed" ? "Pending" : "Completed";
                    break; 
                }
            }
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchTasks.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(fetchTasks.fulfilled, (state, action) => {
            state.status = "success"
            state.tasks = action.payload.tasks
        })
        builder.addCase(fetchTasks.rejected, (state, action) => {
            state.status = "error"
            state.error = action.payload.message
        })
    }
});

export const {statusButtonPresses} = taskSlice.actions;
export default taskSlice.reducer;