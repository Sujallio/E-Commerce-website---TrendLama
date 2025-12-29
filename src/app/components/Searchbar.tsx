import { Search } from "lucide-react"

const Searchbar = () => {
  return (
    <div className="hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md">
        <Search className="text-gray-500 w-4 h-4" />
    <input placeholder="Search.." id="search" className="text-sm outline-0" />
    </div>
  )
}

export default Searchbar
