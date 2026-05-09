import { createSlice } from "@reduxjs/toolkit";

const ThemeSlice = createSlice({
    name: "Myslice",
    initialState: {
        value:true
    },
    reducers: {
        Toggle: (state) => {
       
       state.value = !state.value

        }
    }
})
export const { Toggle } = ThemeSlice.actions
export default ThemeSlice.reducer
