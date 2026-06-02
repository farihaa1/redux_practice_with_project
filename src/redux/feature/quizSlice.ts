import { createSlice } from '@reduxjs/toolkit'
import { quizData } from '../../home/quizData'

// Define a type for the slice state
// export interface quizState {
//   value: number
// }

// Define the initial state using that type
const initialState = {
  quiz: quizData,
  currentQuestionIndex: 0,
  userAnswer: Array(quizData.length).fill(null)
}

export const quizSlice = createSlice({
  name: 'quiz',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setAnswer: (state, action) => {
      const { questionIndex, answer } = action.payload;
      state.userAnswer[questionIndex] = answer
    },
    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.quiz.length - 1) {
        state.currentQuestionIndex += 1
      }

    },
    previousQuestion: (state) => {
      if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex -= 1
      }
    }
  }
})

export const { setAnswer, nextQuestion, previousQuestion } = quizSlice.actions


export default quizSlice.reducer