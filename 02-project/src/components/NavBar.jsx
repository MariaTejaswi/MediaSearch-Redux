
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className="flex justify-between items-center px-10 py-6 bg-(--c2) text-2xl font-semibold">
            <Link to='/' className="font-medium text-2xl">Media Search</Link>
            <div className="flex gap-5 items-center ">
                <Link className='text-base active:scale-95 font-medium bg-(--c4) text-(--c1) rounded px-4 py-2' to='/'>Search</Link>
                <Link className='text-base active:scale-95 font-medium bg-(--c4) text-(--c1) rounded px-4 py-2' to='/collection'>Collection</Link>
            </div>
        </div>
  )
}

export default NavBar