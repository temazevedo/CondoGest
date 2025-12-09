import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    isMenuVisible : true
}

const menu = createSlice({
    name: "menu",
    initialState,
    reducer: {
        toggleMenu: (state) => {

            state.isMenuVisible = !state.isMenuVisible
        }
    }
})

export const { toggleMenu } = menu.actions

export default menu.reducer