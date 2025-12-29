import Link from "next/dist/client/link"

const Footer = () => {
  return (
    <div className="mt-4 text-white flex flex-col items-center md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 p-8 rounded-lg">
      <div className="flex flex-col items-center gap-4 md:items-start">
        <Link href="/" className="flex items-center">
            <img src="./logo.png" width={36} height={36} className="w-6 h-6 md:w-9 h-9" alt="Trendlema" />
            <p className="hidden md:block text-md font-medium tracking-wider"> TRENDLEMA</p>
        </Link>
        <p className="text-sm text-gray-400">@2026 Trendlema.</p>
        <p className="text-sm text-gray-400">All rights reserved.</p>
      </div>
      <div className="flex flex-col items-center gap-4 text-gray-400 text-sm md:items-start">
        <p className="text-sm text-amber-50 "> Links </p>
            <Link href="/">Homepage</Link>
            <Link href="/">Offers</Link>
            <Link href="/">Terms of Service</Link>
            <Link href="/">Privacy Policy</Link>
      </div>
      <div className="flex flex-col items-center gap-4 text-gray-400 text-sm md:items-start">
        <p className="text-sm text-amber-50 "> Links </p>
            <Link href="/">All Products</Link>
            <Link href="/">New Arrival</Link>
            <Link href="/">Best Sales</Link>
            <Link href="/">Sales</Link>
      </div>
      <div className="flex flex-col items-center gap-4 text-gray-400 text-sm md:items-start">
        <p className="text-sm text-amber-50 "> Links </p>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Blog</Link>
            <Link href="/">Program</Link>
      </div>
    </div>
  )
}

export default Footer
