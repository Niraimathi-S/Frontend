import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userDetailSlice.js'

export const store = configureStore({
  reducer: {
    setDetails: userReducer
  },
})