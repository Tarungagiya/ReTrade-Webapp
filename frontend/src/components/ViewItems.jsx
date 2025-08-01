import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router"

const ViewItems = () => {

    const [items, setItems] = useState([])
    const user = useSelector(store => store.storeSlice.user)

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
        <div className="text-[#1b5e20]">
            <h2 className="text-center text-2xl mt-[30px] text-[#1b5e20] font-bold">Posted Items</h2>
            <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-5 max-w-[1000px] my-[30px] mx-auto">
                {
                    items.filter((item) => item.userId === user.userId).map((item) => (
                        <div className="border border-solid border-[#ccc] roundedd-[8px] p-[15px] bg-[#f9fff9]">
                            <img className="max-w-[100%] rounded-[5px]" src={item.image} alt="Image error" /><br />
                            <h3>{item.product_name}</h3><br />
                            <p>Price: ₹{item.price}</p><br />
                            <p>Seller: {item.seller_name}</p><br />
                            <p>Mobile: {item.mobile}</p><br />
                            <p>Location: {item.location}</p><br />
                            <span className="bg-red-600 text-white pt-[5px] pb-[5px] pl-[10px] pr-[10px] text-[0.9em] rounded-[5px] inline-block mt-[10px]">Expired</span><br />
                            <div className="mt-[10px]">
                                <Link className="mr-[10px] text-[#1b5e20] font-bold" to="#">Edit</Link>
                                <Link className="mr-[10px] text-[#1b5e20] font-bold" to="#">Delete</Link>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ViewItems