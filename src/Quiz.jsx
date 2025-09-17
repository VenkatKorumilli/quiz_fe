import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFormik } from "formik";
const Quiz = () => {
  var { category } = useParams();
  var [questions, setQuestions] = useState([]);
  var [score,setScore]= useState() 
  const quizForm = useFormik({
    initialValues: {},
    onSubmit: (values) => {
     let correctAns = 0  
      questions.forEach((question)=>{
      if(values[question.question.text]==question.correctAnswer){
      correctAns++
      }
      })
      setScore(correctAns)
      console.log(correctAns)
    },
  });

  useEffect(() => {
    fetch(`http://localhost:4000/getAllQuestions/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        // console.log(data);
      });
  }, [category]);

  return (
    <div className="border border-2 w-50 mx-auto m-2 card">
      <div className=" d-flex justify-content-between  bg-info">
      <div className="fs-2">Quiz : <span className="fs-2 fw-bold">{category.toUpperCase()}</span></div>
      <div className="fs-2">{score}/{questions.length}</div>
      </div>
      
      <form action="" onSubmit={quizForm.handleSubmit}>
        <ol >
          {questions.map((question) => {
            return (
              <li className="">
                {question.question.text}
                <br></br>
                {question.options.map((option) => (
                  <div>
                    <label key={option}>
                      <input
                        type="radio"
                        name={question.question.text}
                        value={option}
                        onChange={quizForm.handleChange}
                      />
                      {option}
                    </label>
                  </div>
                ))}
              </li>
            );
          })}
        </ol>
        <button className="btn btn-primary ms-4 mb-2">Submit</button>
      </form>
    </div>
  );
};

export default Quiz;
