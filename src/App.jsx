import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import AdminPanel from './page/AdminPanel'
import Login from './page/Login'
import Section from './page/Section'
import Questions from './questions/Questions'

export default  function App() {
  const router = createBrowserRouter ( [ 
    {
      path : "/" ,
      element : <Layout />,
      children : [
        {
          path : "adminpanel",
          element : <AdminPanel />
        },
        {
          path : "*",
          element : <div>404 Not Found</div>
        },
        {
          path : "sections",
          element : <Section />
        }
      ],
    },
        {
          index : true,
          element : <Login />
        },
        {
          path : 'question/id',
          element : <Questions />
        }
  ])
  return (
    <RouterProvider router={router} />
  )
}


console.log();
