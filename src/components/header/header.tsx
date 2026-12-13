import { Menu4 } from "reicon-react"
import "./header.css"

function Header() {
  return (
    <header className='central-Header'>
      <nav className="navbar">
        <div className='nav-Menu'>
          <Menu4 color="#ffffff" />
        </div>
        <div className='nav-Icon'>
          HRSystem
        </div>
        <div className='nav-Search'>
          teste
        </div>
        <div className='nav-User'>
          teste
        </div>
      </nav>
    </header>
  )
}

export default Header