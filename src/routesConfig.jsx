import App from './App.jsx'
import Home from './pages/home/Home.jsx';
import LogIn from './pages/log-in/LogIn.jsx';
import SignUp from './pages/sign-up/SignUp.jsx';
import Post from './pages/post/Post.jsx';

const routesConfig = [
    {
      path: "/",
      element: <App></App>,
      children: [
        {
          path: "/",
          element: <Home/>
        },
        {
          path: "log-in",
          element: <LogIn/>
        }, 
        {
          path: "sign-up",
          element: <SignUp/>
        },
        {
          path: "post/:id",
          element: <Post/>
        }
      ]
    },
]

export default routesConfig