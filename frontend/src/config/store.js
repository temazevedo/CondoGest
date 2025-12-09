import { configureStore } from "@reduxjs/toolkit";
import menu from './menuSlice'

const store = configureStore({
    reducer: {
        store: menu
    }
})

export default store