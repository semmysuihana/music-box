import icon from './../icon.png';
function Header() {
  return(
    <div className="Header">
      <div className="Logo">
        <img src={icon} alt="Logo" className="logoImage" />
        <div className="logoText">
        Box Music
        </div>
         </div>
      {/* <div className="Nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div> */}
    </div>
  );
}

export default Header;