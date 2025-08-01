import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"

const Home = () => {

    const [searchText, setSearchText] = useState("")
    const [items, setItems] = useState([])
    const navigate = useNavigate()

    const itemDetails = (id) => {
        navigate(`/singleitem/${id}`)
    }

    useEffect(() => {
        fetch("http://localhost:3000/api/items/getAllItems")
            .then((res) => res.json())
            .then((data) => {
                setItems(data)
            })
            .catch((err) => {
                console.error("Error: ", err)
            })
    }, [])

    if (!items) return <div>Loading...</div>

    return (
        <div>
            <div className="text-center font-sans bg-[#4caf50] p-[50px] text-white font-bold">
                <h1 className="text-3xl">Buy & Sell Second-Hand Items Easily</h1><br />
                <p className="font-normal">Find great deals and give new life to pre-loved items.</p><br />
                <div className="text-[15px] font-normal">
                    <form>
                        <input onChange={(e) => setSearchText(e.target.value)} className="p-[8px] w-[250px] bg-white text-black" type="text" placeholder="Search for items..." />
                        <button className="bg-[#1b5e20] ml-[10px] px-[12px] py-[8px] text-white hover:bg-[#2e7d32] cursor-pointer">Search</button>
                    </form>
                </div>
            </div>
            {
                searchText ? (
                    <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-5 p-8 max-w-[1000px] mx-auto">
                        {
                            items.filter(item => item.product_name.toLowerCase().includes(searchText.toLowerCase())).map((item) => (
                                <div key={item._id} onClick={() => itemDetails(item._id)} className="bg-white p-[15px] text-center rounded-[5px] shadow-2xl cursor-pointer">
                                    <img className="w-[100%] max-h-[200px] object-cover" src={item.image} alt="Image error" />
                                    <h3 className="text-2xl mt-[10px] mb-[10px] ml-0 mr-0">{item.product_name} - ₹{item.price}</h3>
                                    <p>Location: {item.location}</p>
                                </div>
                            ))
                        }

                    </div>
                ) : (
                    <div className="p-[30px] text-center">
                        <h2 className="text-3xl text-[#2e7d32] font-bold">Featured Categories</h2><br />
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-[15px] max-w-[800px] mx-auto text-[#2e7d32]">
                            <div className="p-[20px] bg-[#a5d6a7] rounded-[5px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#81c784] hover:scale-110"><Link to="/electronics">Electronics</Link></div>
                            <div className="p-[20px] bg-[#a5d6a7] rounded-[5px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#81c784] hover:scale-110"><Link to="/furniture">Furniture</Link></div>
                            <div className="p-[20px] bg-[#a5d6a7] rounded-[5px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#81c784] hover:scale-110"><Link to="/clothing">Clothing</Link></div>
                            <div className="p-[20px] bg-[#a5d6a7] rounded-[5px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#81c784] hover:scale-110"><Link to="/books">Books</Link></div>
                            <div className="p-[20px] bg-[#a5d6a7] rounded-[5px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#81c784] hover:scale-110"><Link to="/sports">Sports</Link></div>
                            <div className="p-[20px] bg-[#a5d6a7] rounded-[5px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#81c784] hover:scale-110"><Link to="/vehicles">Vehicles</Link></div>
                        </div>
                    </div>
                )
            }


            <div className="p-[20px] bg-[#c8e6c9] text-center text-[#2e7d32]">
                <h2 className="text-3xl font-bold">What Our Users Say</h2><br />
                <div>"Great platform! Sold my old phone in no time."</div>
                <div>"Amazing deals on furniture!"</div>
            </div>
        </div>
    )
}

export default Home