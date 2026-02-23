// import index.css from `./index.css`
import { useState } from 'react'
import Results from './results'

export default function Quiz() {

    const questionBank = [
        {
            question: "What is the capital of France?",
            options: ["Berlin", "Madrid", "Paris", "Rome"],
            correctAnswer: "Paris"
        },
        {
            question: "What is the largest planet in our solar system?",
            options: ["Earth", "Jupiter", "Mars", "Saturn"],
            correctAnswer: "Jupiter"
        },
        {
            question: "which language is used for web development?",
            options: ["Python", "JavaScript", "C++", "Java"],
            correctAnswer: "JavaScript"
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Au", "Ag", "Fe", "Pb"],
            correctAnswer: "Au"
        },
        {
            question: "what does HTML stand for?",
            options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyperlinking Text Marking Language"],
            correctAnswer: "Hyper Text Markup Language"
        },
        {
            question: "what does JSX stand for?",
            options: ["JavaScript XML", "JavaScript and HTML", "JavaScript Extended", "JavaScript Syntax Extension"],
            correctAnswer: "JavaScript XML"
        }
    ]

    const [isQuizFinished, setIsQuizFinished] = useState(false);

    const initialAnswers = [null, null, null, null, null, null];
    const [userAnswers, setUserAnswers] = useState(initialAnswers);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const selectedAnswer = userAnswers[currentQuestionIndex]; // null or the selected option

    function handleOptionClick(option) {
        const updatedAnswers = [...userAnswers]; // Create a copy of the userAnswers array
        updatedAnswers[currentQuestionIndex] = option;
        setUserAnswers(updatedAnswers);
    }

    function handleNext() {
        if (currentQuestionIndex === questionBank.length - 1)
            setIsQuizFinished(true);
        else
            setCurrentQuestionIndex(currentQuestionIndex + 1);
    }

    function handlePrevious() {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    }


    function handleRestart() {
        setUserAnswers(initialAnswers);
        setCurrentQuestionIndex(0);
        setIsQuizFinished(false);
    }

    if (isQuizFinished) {
        return <Results userAnswers={userAnswers} questionBank={questionBank} restartQuiz={handleRestart} />;
    }

    return (
        <div className="quiz-container">
            <h2>Question {currentQuestionIndex + 1}</h2>
            <p className="question">{questionBank[currentQuestionIndex].question}</p>
            {questionBank[currentQuestionIndex].options.map((option, index) => (
                <button key={index} className={"option" + (selectedAnswer === option ? " selected" : "")} onClick={() => handleOptionClick(option)}>{option}</button>
            ))}

            <div className="nav-buttons">
                <button className="prev-button" onClick={handlePrevious} disabled={currentQuestionIndex === 0}> Previous</button>
                <button className="next-button" onClick={handleNext} disabled={!selectedAnswer} >
                    {currentQuestionIndex === questionBank.length - 1 ? "Finish Quiz" : "Next"}
                </button>
            </div>
        </div >



    );

}