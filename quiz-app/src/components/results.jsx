export default function Results({ userAnswers, questionBank, restartQuiz }) {
    const calculateScore = () => {
        let score = 0;
        for (let i = 0; i < userAnswers.length; i++) {
            if (userAnswers[i] === questionBank[i].correctAnswer) {
                score++;
            }
        }
        return score;
    };

    const score = calculateScore();


    return (
        <div>
            <h2> Quiz Completed! </h2>
            <p> Your Score: {score}/{questionBank.length}</p>
            <button className="restart-button" onClick={restartQuiz}>  Restart Quiz</button>
        </div>
    );

}