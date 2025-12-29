import Link from "next/link"
import Image from "next/image"
import Searchbar from "./Searchbar"
import { Bell, Home, ShoppingCart } from "lucide-react"

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center border-b border-gray-300 p-4">
      {/* {left} */}
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.png" width={36} height={36} alt="Trendlema" className="w-6 h-6 md:w-9 md:h-9" />
        <p className="hidden md:block text-md font-medium tracking-wider">TRENDLEMA</p>
      </Link>

      {/* {right} */}
      <div className="flex items-center gap-6">
            <Searchbar/>
            <Link href="/">
            <Home className="w-4 h-4 text-gray-600" />
            </Link>
            <Bell className="w-4 h-4 text-gray-600" />
            <Link href="/cart">
            <ShoppingCart className="w-4 h-4 text-gray-600" />
            </Link>
            <Link href="/login">
                Sign-up
            </Link>
      </div>
    </nav>
  )
}

export default Navbar
