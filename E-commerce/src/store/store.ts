import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userDetailSlice.ts'

export const store = configureStore({
  reducer: {
    setDetails: userReducer
  },
})