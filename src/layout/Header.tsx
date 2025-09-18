import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/images/icon.png';
import clsx from 'clsx';

interface HeaderProps {
  onScrollToFooter: () => void;
}

const Header: React.FC<HeaderProps> = ({ onScrollToFooter }) => {
  const navItems = [
    { to: "/", label: "Inicio" },
    { to: "/tienda", label: "Tienda" },
    { to: "/actividades", label: "Actividades" },
    { to: "/blog", label: "Blog" },
    { to: "/nosotros", label: "Nosotros" },
    { to: "#footer", label: "Contacto", isSpecial: true },
  ];

  const [menuButtonClicked, setMenuButtonClicked] = useState(false);
  const [switchingBg, setSwitchingBg] = useState({});
  const [switchingSize, setSwitchingSize] = useState({ height: "80px", width: "80px" });

  useEffect(() => {
    const checkScrollPosition = () => {
      let scrollY = window.scrollY;
      let screenWidth = window.innerWidth;

      if (scrollY > 65 || screenWidth < 768) { // md breakpoint
        setSwitchingBg({ height: '70px' });
        setSwitchingSize({ height: "50px", width: "50px" });
      } else {
        setSwitchingBg({ height: '104px' });
        setSwitchingSize({ height: "80px", width: "80px" });
      }
    };

    window.addEventListener("scroll", checkScrollPosition);
    checkScrollPosition(); // Run on mount

    return () => window.removeEventListener("scroll", checkScrollPosition);
  }, []);

  const dismissMenu = () => {
    setMenuButtonClicked(false);
  };

  const onClickContactLink = () => {
    dismissMenu();
    onScrollToFooter();
  };

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      "block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0",
      isActive ? "font-bold" : ""
    );

  return (
    <div id='header' className='flex flex-col fixed z-20 w-full bg-white [box-shadow:0_8px_6px_-6px_rgba(0,0,0,0.15)]'>
      <div className='flex w-full'>
        <div className={`hidden md:flex justify-center w-full items-center px-4 sm:px-6 md:px-8 py-3 transition-all`} style={switchingBg}>
          <nav className='DESKTOP-MENU justify-center font-gayathri font-thin text-md lg:text-lg hidden md:flex'>
            <ul className='flex flex-row [&_li]:py-3 [&_li]:md:px-6 [&_li]:lg:px-8 [&_li]:flex [&_li]:items-center font-gayathri font-medium'>
              {navItems.slice(0, 3).map((item) => (
                <li key={item.to} className='hover:underline'>
                  <NavLink to={item.to} className={getNavLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              
              <Link to="/">
                <img src={logo} className='h-20 w-20' alt="Logo" style={switchingSize} />
              </Link>

              {navItems.slice(3).map((item) => (
                <li key={item.to} className='hover:underline'>
                  {item.isSpecial ? (
                    <a href="#footer" onClick={onClickContactLink} className="cursor-pointer">
                      {item.label}
                    </a>
                  ) : (
                    <NavLink to={item.to} className={getNavLinkClass}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* MOBILE MENU */}
        <div className='flex w-full justify-between items-center md:hidden px-4 sm:px-6 md:px-8 py-3 transition-all' style={switchingBg}>
          <Link to="/">
            <img src={logo} className='h-12 w-12 md:hidden' alt="Logo" />
          </Link>

          <button onClick={() => setMenuButtonClicked((prev) => !prev)} className='p-[0.6rem] pr-1 sm:pr-2 md:hidden transition-all'>
            <svg className="w-5 h-4 text-black" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeWidth="1.7" d="M1 1h15M1 7h15M1 13h15"/>
            </svg>
          </button>
        </div>
      </div>

      <nav>
        <section className="MOBILE-MENU flex md:hidden">
          <div className={menuButtonClicked ? "showMenuNav" : "hideMenuNav"}>
            <div className="absolute top-0 right-0 px-8 py-8" onClick={() => setMenuButtonClicked(false)}>
              <svg className="h-8 w-8 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </div>
            <ul className="flex flex-col items-center justify-between min-h-[250px] space-y-10 font-gayathri text-lg">
              {navItems.map((item) => (
                <li key={item.to} className='hover:underline'>
                  {item.isSpecial ? (
                    <a href="#footer" onClick={onClickContactLink} className="cursor-pointer">
                      {item.label}
                    </a>
                  ) : (
                    <NavLink to={item.to} onClick={dismissMenu} className={getNavLinkClass}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </nav>

      <style>{`
        .hideMenuNav { display: none; }
        .showMenuNav { display: flex; position: fixed; width: 100%; height: 100vh; top: 0; left: 0; background: white; z-index: 20; flex-direction: column; justify-content: center; align-items: center; }
      `}</style>
    </div>
  );
}

export default Header
