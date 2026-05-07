import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Applayout from './Layout/Applayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import AboutUs from './Pages/About'
import WhyChooseUs from './Pages/WhyChooseUs'
import FAQ from './Pages/FAQ'
import ServicesOverview from './Pages/Services/ServicesOverview'
import ServiceDetail from './Pages/Services/ServicesDetails'
import OnDemandOverview from './Pages/OnDemandOverview'
import Career from './Pages/Career'
import ReachUs from './Pages/ReachUs'
import LegalPage from './Pages/Legal'
import Platform from './Pages/Platform'
import EarlyAccess from './Pages/ReachUs'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<Applayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<AboutUs/>
        },
        {
          path:"/platform",
          element:<Platform/>
        },
        {
          path:"/why-choose-us",
          element:<WhyChooseUs/>
        },
        {
          path:"/faq",
          element:<FAQ/>
        },
        {
          path:"/services",
          element:<ServicesOverview/>
        },
        {
          path:"/services/:slug",
          element:<ServiceDetail/>
        },
        {
          path:"/ondemand",
          element:<OnDemandOverview/>
        },
        {
          // path:"/career",
          // element:<Career/>
        },
        {
          path:"/early-access",
          element:<EarlyAccess/>
        },
        {
          path:"/legal",
          element:<LegalPage/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App