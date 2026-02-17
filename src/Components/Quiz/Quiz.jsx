import React, { useState, useRef } from 'react';
import { data } from '../../assets/data';
import './Quiz.css';

function Quiz() {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[index]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);
  const Option_arr = [Option1, Option2, Option3, Option4];

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add('correct');
        setLock(true);
        setScore(prev => prev + 1);
      } else {
        e.target.classList.add('wrong');
        setLock(true);
        Option_arr[question.ans - 1].current.classList.add('correct');
      }
    }
  };

  const next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return 0;
      }
      setIndex(prevIndex => prevIndex + 1);
      setQuestion(data[index + 1]);
      setLock(false);
      Option_arr.forEach((option) => {
        option.current.classList.remove('wrong');
        option.current.classList.remove('correct');
      });
    }
  };

  const restart = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
    Option_arr.forEach((option) => {
      option.current.classList.remove('wrong');
      option.current.classList.remove('correct');
    });
  };

  if (result) {
    return (
      <div className="container">
        <h1>Quiz</h1>
        <hr />
        <h2>You Scored {score} out of {data.length}</h2>
        <button onClick={restart}>Restart</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Quiz</h1>
      <hr />
      <h2>{index + 1}. {question.question}</h2>
      <ul>
        <li ref={Option1} onClick={(e) => { checkAns(e, 1); }}>{question.option1}</li>
        <li ref={Option2} onClick={(e) => { checkAns(e, 2); }}>{question.option2}</li>
        <li ref={Option3} onClick={(e) => { checkAns(e, 3); }}>{question.option3}</li>
        <li ref={Option4} onClick={(e) => { checkAns(e, 4); }}>{question.option4}</li>
      </ul>
      <button onClick={next}>Next</button>
      <div className="index">{index + 1} of {data.length} question</div>
    </div>
  );
}

export default Quiz;
