import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider, Link } from "react-router-dom";
import QuizApp from "./QuizApp.jsx";
import Login from "./pages/Login.jsx";
import Registration from "./pages/Registeration.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:[
    {
    path:"/getAllQuestions/:category",
    element:<QuizApp></QuizApp>
    },
    {
    path:"/login",
    element:<Login></Login>
    },
    {
    path:"/register",
    element:<Registration></Registration>
    }
    ]
  },
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
