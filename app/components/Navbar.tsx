"use client";

import { usePathname } from "next/navigation";

import Link from "next/link"
const navLinks = [
  { name: "Home", path: "/home" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Users", path: "/users" }
];
export default function Navbar() {
  const pathname = usePathname();
  console.log(pathname)


  return (
    <div className="w-full h-16 bg-gray-800 text-white flex items-center px-4">
      <ul className="flex gap-4 mx-auto ">
        {navLinks.map((link) => (
        <li className={`px-2 py-1 rounded hover:bg-amber-300 ${pathname.includes(link.path) ? "bg-amber-300 text-black" : "bg-blue-200 text-black"}`} key={link.path}><Link href={link.path}>{link.name}</Link></li>
        ))}
      </ul>
    </div>
  )
}
