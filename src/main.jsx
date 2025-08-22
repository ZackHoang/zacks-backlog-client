import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Home from './pages/home/Home.jsx';
import LogIn from './pages/log-in/LogIn.jsx';
import SignUp from './pages/sign-up/SignUp.jsx';
import Post from './pages/post/Post.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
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
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
