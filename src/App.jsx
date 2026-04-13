import iconFacebook from "./assets/images/icon-facebook.svg";
import iconInsta from "./assets/images/icon-instagram.svg";

import iconTwitter from "./assets/images/icon-twitter.svg";
import iconPinterest from "./assets/images/icon-pinterest.svg";
import logo from "./assets/images/logo.svg";
import Header from "./ui/Header";
import SecondSection from "./ui/Second";
import Testimonials from "./ui/Testimonial";
import Gallery from "./ui/Gallery";
function App() {
  return (
    <div>
      <Header />
      <SecondSection />
      <Testimonials />
      <Gallery />
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <section className="bg-[#458c7e] flex flex-col items-center py-16 gap-10 ">
      <img src={logo} className="w-32" />

      <ul className="flex gap-10 text-[#2c7566]">
        <li>
          <a href="" className="hover:text-white">
            About
          </a>
        </li>
        <li>
          <a href="" className="hover:text-white">
            Services
          </a>
        </li>
        <li>
          <a href="" className="hover:text-white">
            Product
          </a>
        </li>
      </ul>
      <div className="flex justify-around px-6 py-8 gap-2">
        <img
          src={iconFacebook}
          alt="facebook"
          className="cursor-pointer hover:brightness-200"
        />
        <img src={iconInsta} className="cursor-pointer hover:brightness-200" />
        <img
          src={iconTwitter}
          className="cursor-pointer hover:brightness-200"
        />
        <img
          src={iconPinterest}
          className="cursor-pointer hover:brightness-200"
        />
      </div>
    </section>
  );
}
export default App;
