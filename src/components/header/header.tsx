import { Menu4, SearchNormal2 } from "reicon-react"
import "./header.css"

function Header() {
  return (
    <header className='central-Header'>
      <nav className="navbar">
        <div className='nav-Menu'>
          <button>
            <Menu4 color="#ffffff" size={30}/>
          </button>
        </div>
        <div className='nav-Icon'>
          <figure>
            <img src="../../../src/assets/HRSystem-Logo-Small.png" alt="HRSystem Logo" />
          </figure>
        </div>
        <div className='nav-Search'>
          <input type="search" name="" id="" />
          <button>
            <SearchNormal2 color="#ffffff" />
          </button>
        </div>
        <div className='nav-User'>
          teste
        </div>
      </nav>
    </header>
  )
}

export default Header