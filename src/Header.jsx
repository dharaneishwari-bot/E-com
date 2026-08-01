import Nav from"./Nav"
function Header({setsearchquery}) {

  let darkmode=()=>{
      document.body.classList.toggle('toglemode')
    }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand-mark">
          <div className="brand-badge">E</div>
          <span>E-Store</span>
        </div>

        <div className="header-actions">
          <input
            className="search-input"
            onChange={(e)=>{setsearchquery(e.target.value)}}
            placeholder="Search products"
            type="text"
          />
          <Nav />
          <button className="icon-button" onClick={darkmode} type="button" aria-label="Toggle dark mode">
            <img height={24} width={24} src="https://www.svgrepo.com/show/309493/dark-theme.svg" alt="" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header