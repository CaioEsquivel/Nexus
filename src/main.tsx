import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'leaflet/dist/leaflet.css'

import './index.css'
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

import { Index } from './pages/Index';
import { Home } from './pages/Home';
import { PostId } from './pages/PostId';
import { UserId } from './pages/UserId';
// @ts-ignore - Users is a JavaScript module without a declaration file
import { Users } from './pages/Users'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Index />,
    children:[
      {
        index:true,
        element: <Home />
      },
      {
        path:"/post/:id",
        element: <PostId/>
      },
      {
        path:"/user/:id",
        element: <UserId/>
      },
      {
        path:"/user",
        element: <Users/>
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <RouterProvider router={router} />

  </StrictMode>,

)
