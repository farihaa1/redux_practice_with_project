import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "../redux/hook";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import QuizControl from "./quizControl";
import { setAnswer } from "@/redux/feature/quizSlice";

export default function Question() {
  const dispatch = useAppDispatch();
  const { quiz, currentQuestionIndex, userAnswer } = useAppSelector(
    (state) => state.question,
  );

  const currentAnswer = userAnswer[currentQuestionIndex];

  const handleAnswerChange = (ans: string) => {
    dispatch(
      setAnswer({
        questionIndex: currentQuestionIndex,
        answer: ans,
      }),

      console.log(currentQuestionIndex, ans),
    );
  };
  const currentQuestion = quiz[currentQuestionIndex];
  console.log(currentQuestion);
  return (
    <div className="flex w-75 justify-center">
      <Card className="flex bg-gray-100 justify-center align-middle">
        <CardHeader>
          <CardTitle className="text-2xl ">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            {currentQuestion.options.map((option, idx) => (
              <Button
                variant={option === currentAnswer ? "default" : "outline"}
                onClick={() => handleAnswerChange(option)}
                className="w-full mt-3 py-6 bg-gray-700 text-white"
                size={"lg"}
                key={idx}
              >
                {option}
              </Button>
            ))}
          </div>

          <QuizControl></QuizControl>
        </CardContent>
      </Card>
    </div>
  );
}
