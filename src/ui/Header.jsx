import { useState } from "react";
import logo from "../assets/images/logo.svg";
import imgMobile from "../assets/images/mobile/image-header.jpg";
import imgDesktop from "../assets/images/desktop/image-header.jpg";
import imgArrow from "../assets/images/icon-arrow-down.svg";
import iconHamburger from "../assets/images/icon-hamburger.svg";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <header className="relative ">
        {/* mobile image */}
        <img src={imgMobile} alt="" className="block md:hidden w-full" />
        {/* desktop image */}
        <img src={imgDesktop} alt="" className="hidden md:block w-full" />

        {/* overlay Content */}
        <div className="absolute inset-0 flex flex-col mx-4">
          <div className="flex justify-between align-center">
            <a href="">
              <img src={logo} className="mt-4 mx-2 w-32" />
            </a>

            {/* desktop menu */}
            <nav className="mt-6 mx-4">
              <ul className="hidden md:flex text-white gap-5 text-2xl ">
                <li>
                  <a href="">About</a>
                </li>
                <li>
                  <a href="">Services</a>
                </li>
                <li>
                  <a href="">Projects</a>
                </li>
                <li>
                  <a
                    href=""
                    className="bg-white text-black px-6 py-2 uppercase rounded-full"
                  >
                    CONTACT
                  </a>
                </li>
              </ul>
              {/* mobile menu */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="block md:hidden flex items-center justify-center "
              >
                <img src={iconHamburger} alt="menu" fixed />
              </button>

              {isOpen && (
                <ul className="absolute right-2 top-16 text-white w-50 space-y-4  bg-gray-100 text-center mt-6  shadow-lg">
                  <li className="text-gray-500 mb-2 ">
                    <a href="">About</a>
                  </li>
                  <li className="text-gray-500">
                    <a href="">Services</a>
                  </li>
                  <li className="text-gray-500">
                    <a href="">Projects</a>
                  </li>
                  <li className="text-[black] mb-4">
                    <a
                      href=""
                      className="bg-yellow-400 px-6 py-2 uppercase rounded-full"
                    >
                      CONTACT
                    </a>
                  </li>
                </ul>
              )}
            </nav>
          </div>
          <div className="flex flex-col items-center  justify-center flex-1 gap-12 ">
            <h1 className="text-white text-4xl md:text-6xl font-bold tracking-widest uppercase text-center">
              WE ARE CREATIVES
            </h1>
            <img src={imgArrow} alt="scroll down" className="animate-bounce" />
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
