import { useState } from "react";
import { BiPhoneCall } from "react-icons/bi";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";
import Dark from "./Dark";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { id: 1, name: "Home", link: "/" },
    { id: 2, name: "Programs", link: "/programs" },
    { id: 3, name: "Training", link: "/training" },
    { id: 4, name: "Pricing", link: "/pricing" },
  ];

  return (
    <nav className="w-full bg-slate-900 text-white px-6 py-3">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="https://marketplace.canva.com/EAGM_nMYwXY/2/0/1600w/canva-black-and-blue-illustrative-health-and-fitness-sporting-club-logo-UzMNmj-BlkM.jpg"
            alt="Gym Logo"
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-sky-400">GYM</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
          {navLinks.map((item) => (
            <li key={item.id}>
              <Link
                to={item.link}
                className="hover:text-sky-400"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-sky-400">
            <BiPhoneCall className="text-xl" />
            <span className="text-sm font-medium">+91 63725 51581</span>
          </div>

          <button className="hidden md:block bg-sky-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-sky-500">
            Join Now
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 text-gray-300 font-medium">
          {navLinks.map((item) => (
            <li key={item.id}>
              <Link
                to={item.link}
                onClick={() => setOpen(false)}
                className="hover:text-sky-400"
              >
                {item.name}
              </Link>
            </li>
          ))}

          <button className="bg-sky-400 text-black py-2 rounded-md font-semibold">
            Join Now
          </button>

          <Dark />
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
