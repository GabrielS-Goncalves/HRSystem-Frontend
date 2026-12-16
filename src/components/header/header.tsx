import { Help, Menu4, SearchNormal2, UserOctagon } from "reicon-react"
import "./header.css"

function Header() {
  return (
    <header className='central-Header'>
      <nav className="central-Navbar">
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
        <div className="nav-Search">
          <search className='search-Area'>
            <SearchNormal2 color="#6b7280" size={18} className="search-Icon" />
            <input type="search" placeholder="Search..." aria-label="Search" />
            <kbd>
              <span>Ctrl+</span>
              <span>K</span>
            </kbd>
          </search>
        </div>
        <div className='nav-User'>
          <div>
            <button>
              <Help color="white" size={36} />
            </button>
            <button>
              <UserOctagon color="white" size={36} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header