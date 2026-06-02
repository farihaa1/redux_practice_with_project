import { Button } from "@/components/ui/button";
import { nextQuestion, previousQuestion } from "@/redux/feature/quizSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";

export default function QuizControl() {
  const { quiz, currentQuestionIndex, userAnswer } = useAppSelector(
    (state) => state.question,
  );
  const dispatch = useAppDispatch();

  const isAnswerSelected = userAnswer[currentQuestionIndex] !== null;

  const handleNext = () => {
    if (isAnswerSelected) {
      dispatch(nextQuestion());
    }
  };
  const handlePrevious = () => {
    dispatch(previousQuestion());
  };

  return (
    <div className=" flex justify-between mt-4 space-x-4 ">
      <Button onClick={handlePrevious} className="bg-gray-300">
        previous
      </Button>
      <Button onClick={handleNext} className="bg-gray-300">
        next
      </Button>
    </div>
  );
}
