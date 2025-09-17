import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const QuizApp = () => {
  var { category } = useParams();
  var [questions, setQuestions] = useState([]);
  var [score, setScore] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (!window.localStorage.getItem("token")) {
      alert("Please Login");
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    fetch(`http://localhost:4000/getAllQuestions/${category}`, {
      headers: {
        token: window.localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if(data.msg==="sessionTimeout"){
        alert("Session Timeout")
        navigate("/login")
        }
        else{
        setQuestions([...data]);
        }
      });
  }, [category]);

  function handleChange(e) {
    setQuestions((questions) => {
      var ques = questions.map((q) => {
        if (q.id == e.target.name) {
          q.selectedOption = e.target.value;
        }
        return q;
      });
      return ques;
    });
    return questions;
  }

  function handleSubmit() {
    fetch("http://localhost:4000/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ questions, category }),
    })
      .then((res) => res.json())
      .then((data) => {
        setScore(data.score);
      });
  }

  return (
    <>
      <div className="border border-2 w-75 mx-auto m-2 card">
        <div className="fs-2 bg-info d-flex align-items-center justify-content-between">
          <div>
            <span className="fs-2 ms-2 me-2">Quiz :</span>
            <span className="fs-2 fw-bold">{category.toUpperCase()}</span>
          </div>
          {score && <div className="me-4">Score : {score}/10</div>}
        </div>
        <div>
          <ol>
            {questions.map(({ question, options, id }) => {
              return (
                <li>
                  {question.text}
                  <ol style={{ marginLeft: "-30px" }}>
                    {options.map((option) => {
                      return (
                        <li key={option} className="list-unstyled">
                          <input
                            type="radio"
                            value={option}
                            name={id}
                            onChange={(e) => {
                              handleChange(e);
                            }}
                          ></input>
                          {option}
                        </li>
                      );
                    })}
                  </ol>
                </li>
              );
            })}
          </ol>
          <button
            className="btn btn-primary ms-2 mb-2"
            onClick={() => {
              handleSubmit();
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </>
  );
};

export default QuizApp;
