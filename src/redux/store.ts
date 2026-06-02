import { configureStore } from '@reduxjs/toolkit'
import { quizSlice } from './feature/quizSlice'
// ...

export const store = configureStore({
  reducer: {
    question:quizSlice.reducer
  }
})

// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store