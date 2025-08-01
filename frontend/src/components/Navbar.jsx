import { Link } from "react-router"
import Avatar from 'react-avatar';
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../store/StoreSlice";

const Navbar = () => {

    const user = useSelector(store => store.storeSlice.user)
    const dispatch = useDispatch()

    const logoutFun = () => {
        localStorage.removeItem("user")
        dispatch(setUser(null))
    }

    return (
        <div className="flex justify-between px-15 py-6 bg-[#1B5E20] text-white">
            <div>
                <h1 className="text-2xl font-bold">ReTrade</h1>
            </div>
            <div className="text-[15px] font-bold">
                <ul className="flex gap-10">
                    <li className="hover:text-[#a5d6a7]"><Link to="/">Home</Link></li>
                    <li className="hover:text-[#a5d6a7]"><Link to="/about">About</Link></li>
                    <li className="hover:text-[#a5d6a7]"><Link to="/contact">Contact</Link></li>
                    <li className="relative group">
                        <Link to="#" className="text-white">Categories</Link>

                        <div className="absolute top-full left-0 hidden group-hover:block bg-white text-black w-40 p-4 rounded-2xl shadow-lg z-50">
                            <ul>
                                <li className="p-0.5 hover:bg-[#a5d6a7]"><Link to="/electronics">Electronics</Link></li>
                                <li className="p-0.5 hover:bg-[#a5d6a7]"><Link to="/furniture">Furniture</Link></li>
                                <li className="p-0.5 hover:bg-[#a5d6a7]"><Link to="/clothing">Clothing</Link></li>
                                <li className="p-0.5 hover:bg-[#a5d6a7]"><Link to="/books">Books</Link></li>
                                <li className="p-0.5 hover:bg-[#a5d6a7]"><Link to="/sports">Sports</Link></li>
                                <li className="p-0.5 hover:bg-[#a5d6a7]"><Link to="/vehicles">Vehicles</Link></li>
                            </ul>
                        </div>
                    </li>
                    <li className="hover:text-[#a5d6a7]"><Link to="/viewitems">View Item</Link></li>
                    <li className="bg-[#4CAF50] px-2 text-center rounded-[5px]"><Link to="/postitem">Post Item</Link></li>
                    <li className="bg-[#4CAF50] px-2 text-center rounded-[5px]"><Link to="/showmessages">Show Messages</Link></li>
                    <li className="relative group">
                        <img src={user.photoURL} alt="Profile" width="25" className="rounded-full cursor-pointer" />
                        <div className="absolute opacity-80 top-full left-[-150px] hidden group-hover:block bg-white text-black w-60 p-4 rounded-2xl shadow-lg z-50">
                            <ul>
                                <li className="p-0.5">User Name: {user.name}</li>
                                <li className="p-0.5">Email: {user.email}</li>
                                <li className="p-0.5 underline" onClick={logoutFun}><Link to="#">LogOut</Link></li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Navbar