import { Outlet } from "react-router-dom"
import Header from "../header/header"

function Applayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Applayout