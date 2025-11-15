import React from "react";
import Image from "next/image";
import images from "@/app/imagesPath";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="  px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Image src={images.logo} alt="Logo" width={190} height={40} />
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 ">
          <Link href="/">
            <button>Home</button>
          </Link>
          <Link href="/blog">
            <button>Blog</button>
          </Link>
          <Link href="/contact">
            <button>Contact</button>
          </Link>
          <Link href="/tableBooking">
            <button>Book a table</button>
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link href="/login">
            <button className="px-6 py-2 font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-100 transition">
              Login
            </button>
          </Link>
          <Link href="/signup">
            <button className="px-6 py-2 font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-100 transition">
              Signup
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
