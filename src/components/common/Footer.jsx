import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { IoSend } from "react-icons/io5";


function Footer() {
  return (
    <footer className="w-full bg-darkBlue text-white  pt-16 pb-16 font-montserrat">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row justify-between items-start gap-10">
        {/* Left: Brand + tagline */}
        <div className="flex-1 min-w-[220px]">
          <div className="text-4xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Plottingwala
          </div>
          <div className="text-white text-opacity-70 mb-5 leading-snug text-base max-w-sm">
            India's trusted platform for buying and selling plots—simple, secure, and transparent. Browse verified listings and connect directly for a hassle-free deal.
          </div>
          <div className="flex gap-3 mt-4">
            <a href="#" className="bg-white/90 text-accentOrange hover:bg-accentOrange hover:text-white rounded-full p-2 transition">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="bg-white/90 text-accentOrange hover:bg-accentOrange hover:text-white rounded-full p-2 transition">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* MarketYard + Contact columns */}
        <div className="flex flex-1 flex-col md:flex-wrap lg:flex-nowrap md:flex-row justify-between w-full gap-10 mt-5">

          {/* MarketYard */}
          <div className="min-w-[140px] mb-4 md:w-[45%] lg:w-auto">
            <div className="font-bold mb-2 text-xl">MarketYard</div>
            <ul className="space-y-2 text-white/90 text-base">
              <li><a href="#">Our Features</a></li>
              <li><a href="#">About us</a></li>
              <li><a href="#">How it works</a></li>
              <li><Link to="/terms-conditions">Terms & conditions</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/delete-account-policy">Delete Account Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-[180px] mb-4 md:w-[45%] lg:w-auto">
            <div className="font-bold mb-2 text-xl">Contact</div>
            <ul className="text-white/90 text-base space-y-2">
              <li>+91 9545383990</li>
              <li>www.Plottingwala.in</li>
              <li>plottingwala@gmail.com</li>
              <li className="mt-2">Karbhornagar, pimpri,<br />pune- Maharashtra</li>
            </ul>
          </div>

          {/* Get The Information */}
          <div className="min-w-[220px] mb-2 sm:mb-0 w-full sm:w-auto md:w-full lg:w-auto">
            <div className="font-bold mb-2 text-xl">Get The Information</div>
            <form className="flex items-center mt-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-2 rounded-l-lg focus:outline-none text-gray-900"
                required
              />
              <button
                type="submit"
                className="bg-accentOrange hover:bg-accentOrange text-white px-2 py-2 rounded-r-lg font-bold text-lg ml-[-1px] flex items-center justify-center"
              >
                <IoSend size={24} />
              </button>
            </form>
          </div>
        </div>


      </div>
    </footer>
  );
}

export default Footer;