import React from 'react'
import { Link,Outlet } from 'react-router-dom'
function Layout() {
  return (<>
  <Link to="/">Insert |</Link>
  <Link to="/display">Display |</Link>
  <Link to="/update">Update |</Link>
  <Outlet/>
  </>
  )
}

export default Layout