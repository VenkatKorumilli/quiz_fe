import { Link, Outlet, useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  var navigate = useNavigate()
  function handleClick(){
  window.localStorage.removeItem("token")
  navigate("/login")
  }


  return (
    <div>
      <div className="navbar-bg text-light d-flex justify-content-between align-items-center navbar-bg">
         <img src="https://edupolyoldsite.vercel.app/common/assets/edupoly-logo-dark.png" className="m-1 ms-2" width="180px"/>
        <ul className="d-flex justify-content-between align-items-center list-unstyled gap-2 me-4 mb-0">
           {
            window.localStorage.getItem("token") && (
            <>
           <button className="btn btn-danger" onClick={()=>{handleClick()}}>Logout</button>
            </>
            )}
           {!window.localStorage.getItem("token") && (
           <>
            <li className="btn btn-primary"><Link className="text-decoration-none text-light" to="/login">Login</Link></li>
            <li className="btn btn-light"><Link className="text-decoration-none text-dark" to="/register">Signup</Link></li>
           </>
           )
           }
            
        </ul>
      </div>

      <ul className="list-unstyled bg-secondary d-flex gap-4 ps-2">
        <li>
          <Link
            className="text-decoration-none text-light fs-3"
            to="/getAllQuestions/sport_and_leisure"
          >
            Sport and Leisure
          </Link>
        </li>
        <li>
          <Link
            className="text-decoration-none text-light fs-3"
            to="/getAllQuestions/science"
          >
            Science
          </Link>
        </li>
        <li>
          <Link
            className="text-decoration-none text-light fs-3"
            to="/getAllQuestions/film_and_tv"
          >
            Film and TV
          </Link>
        </li>
      </ul>

        <Outlet></Outlet>
    </div>
  );
}

export default App;
