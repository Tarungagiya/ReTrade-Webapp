import { useEffect } from "react"
import { useState } from "react"
import { useNavigate } from "react-router"

const Electronics = () => {

    const [items, setItems] = useState([])
    const navigate = useNavigate()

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

    const itemDetails = (id) => {
        navigate(`/singleitem/${id}`)
    }

    return (
        <div className="bg-[#e8f5e9] text-[#2e7d32]">
            <div className="text-center p-[50px] bg-[#4caf50] text-white">
                <h1 className="text-3xl font-bold">Electronics</h1><br />
                <p>Browse through a wide range of second-hand electronic items.</p>
            </div>
            <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-5 p-8 max-w-[1000px] mx-auto">
                {
                    items.filter((item) => item.category === "Electronics").map((item) => (

                        <div key={item._id} onClick={() => itemDetails(item._id)} className="bg-white p-[15px] text-center rounded-[5px] shadow-2xl cursor-pointer">
                            <img className="w-[100%] max-h-[200px] object-cover" src={item.image} alt="Image error" />
                            <h3 className="text-2xl mt-[10px] mb-[10px] ml-0 mr-0">{item.product_name} - ₹{item.price}</h3>
                            <p>Location: {item.location}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Electronics