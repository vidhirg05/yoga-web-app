import React, { useContext, useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate} from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Switch from '@mui/material/Switch';
import { FaBars } from "react-icons/fa";
import photoURL from "../../assets/home/girl.jpg";
import { motion } from "framer-motion";
import { AuthContext } from '../../utilities/providers/AuthProvider'; // adjust path



const navLinks = [
  { name: 'Home', route: "/" },
  { name: 'Instructors', route: "/instructors" },
  { name: 'Classes', route: "/classes" },
];

const theme = createTheme({
  palette: {
    primary: { main: "#ff0000" },
    secondary: { main: "#00ff00" },
  },
});

export const NavBar = () => {
    const {user,logout} =useContext(AuthContext);
  //const {user,logout}  = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHome, setIsHome] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isFixed, setIsFixed] = useState(false);
  const [isDarkMode, setDarkMode] = useState(false);
  const [navBg, setNavBg] = useState('bg-[#15151580]');
  //const [user, setUser] = useState(null);  // Assuming `null` means logged out and non-null means logged in

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen)
  };

  useEffect(() => {
    const darkClass = 'dark';
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add(darkClass);
    } else {
      root.classList.remove(darkClass);
    }
  }, [isDarkMode]);

  useEffect(() => {
    setIsHome(location.pathname === '/');
    setIsLogin(location.pathname === '/login');
    setIsFixed(location.pathname === '/register' || location.pathname === '/login');
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      const currentPosition = window.pageYOffset;
      setScrollPosition(currentPosition);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (scrollPosition > 100) {
      if (isHome) {
        setNavBg('bg-white backdrop-filter backdrop-blur-xl bg-opacity-0 dark:text-white text-black')
      } else {
        setNavBg('bg-white dark:bg-black dark:text-white text-black')
      }
    } else {
      setNavBg(`${isHome || location.pathname === '/' ? 'bg-transparent' : 'bg-white dark:bg-black'} dark:text-white text-white`)
    }
  }, [scrollPosition]);

  const handleLogout = () => {
    console.log("Logged out");
    logout();
    //setUser(null); // Simulate logout
  };

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`${isHome ? navBg : "bg-white dark:bg-black backdrop-blur-2xl"} ${isFixed ? 'static' : 'fixed'} top-0 transition-colors duration-500 ease-in-out w-full z-10`}>
      <div className='lg:w-[95%] mx-auto sm:px-6 lg:px-6'>
        <div className='px-4 py-4 flex items-center justify-between'>
          {/* Logo */}
          <div onClick={() => navigate('/')} className="flex-shrink-0 cursor-pointer pl-7 md:p-0 flex items-center">
            <div>
              <h1 className='text-2xl inline-flex gap-3 items-center font-bold'>PulseYoga<img src="/yoga-logo.png" alt="" className='w-8 h-8' /></h1>
              <p className='font-bold text-[13px] tracking-[8px]'>Quick Explore</p>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center">
            <button type="button" onClick={toggleMobileMenu} className="text-gray-300 hover:text-white focus:outline-none">
              <FaBars className="h-6 w-6 hover:text-primary" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className='hidden md:block text-black dark:text-white'>
            <div className='flex'>
              <ul className='ml-10 flex items-center space-x-4 pr-4'>
                {navLinks.map((link) => (
                  <li key={link.route}>
                    <NavLink
                      to={link.route}
                      className={({ isActive }) =>
                        `font-bold transition-colors duration-300 ${isActive ? 'text-blue-500' : 'text-white hover:text-blue-500'}`
                      }>
                      {link.name}
                    </NavLink>
                  </li>
                ))}

                {/* Login / Logout Button */}
                {user ? (
                  <>
                    {/* Dashboard Link for Logged-in Users */}
                    <li>
                      <NavLink to='/dashboard' className={({ isActive }) =>
                        `font-bold transition-colors duration-300 ${isActive ? 'text-blue-500' : 'text-white hover:text-blue-500'}`
                      }>Dashboard</NavLink>
                    </li>

                    {/* User Profile */}
                    <li>
                      <img src={photoURL} alt="" className="h-[40px] rounded-full w-[40px]" />
                    </li>

                    {/* Logout Button */}
                    <li>
                      <NavLink onClick={handleLogout} className={'font-bold px-3 py-2 bg-secondary text-white rounded-xl'}>Logout</NavLink>
                    </li>
                  </>
                ) : (
                  <li>
                    <NavLink to="/login" className={({ isActive }) =>
                      `font-bold transition-colors duration-300 ${isActive ? 'text-blue-500' : isDarkMode ? 'text-white hover:text-blue-400' : 'text-black hover:text-blue-500'}`
                    }>Login</NavLink>
                  </li>
                )}

                {/* Dark Mode Toggle */}
                <li>
                  <ThemeProvider theme={theme}>
                    <div className='flex flex-col justify-center items-center'>
                      <Switch onChange={() => setDarkMode(!isDarkMode)} />
                      <h1 className='text-[8px]'>Light | Dark</h1>
                    </div>
                  </ThemeProvider>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
