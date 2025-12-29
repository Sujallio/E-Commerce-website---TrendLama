import Productlist from "./components/Productlist"

const Homepage = () => {
  return (
    <div className=''>
      <div className="relative aspect-[3/1] mb-12">
        <img src="/featured.png" alt="Featured" className="w-full h-auto" />
      </div>
      <Productlist/>
    </div>
  )
}

export default Homepage