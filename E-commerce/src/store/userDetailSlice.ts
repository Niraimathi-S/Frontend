import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    userDetails: {
        username: '',
        email: '',
        token: '',
        id: ''
    }
}

export const userDetailSlice = createSlice({
    name: 'userDetails',
    initialState,
    reducers: {
        setDetails: (state, action) => {
            state.userDetails = {
                ...state.userDetails, ...action.payload
            }
        }
    },

    // name: 'addCartItem',
    // reducers: {
    //     addCartItem: (state, action) => {
    //         state.cartItems.push(action.payload);
    //     }
    // }
})

export const { setDetails } = userDetailSlice.actions;
export default userDetailSlice.reducer;