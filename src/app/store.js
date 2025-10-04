
import { configureStore } from "@reduxjs/toolkit";
import reducer, {taskSlice} from "../features/tasks/taskSlice";

export default configureStore({
    reducer: {
        tasks: taskSlice.reducer
    }
})