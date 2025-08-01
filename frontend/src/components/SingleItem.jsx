import { useEffect, useState } from "react"
import { useParams } from "react-router"

const SingleItem = () => {

    const { id } = useParams()
    const [item, setItem] = useState(null)

    useEffect(() => {
        fetch(`http://localhost:3000/api/items/getItem/${id}`)
            .then((res) => res.json())
            .then((data) => setItem(data))
            .catch((err) => console.error(err))
    }, [id])

    if (!item) return <div>Loading...</div>

    return (
        <div className="max-w-[800px] mt-[50px] mb-[50px] ml-auto mr-auto bg-white rounded-[10px] shadow-2xl p-[30px] text-center">
            <img className="max-w-[100%] h-auto rounded-[8px]" src={item.image} alt="product image" />
            <h2 className="text-2xl mt-[20px]">{item.product_name}</h2>
            <p className="mt-[10px] mb-[10px] ml-0 mr-0 text-[#555]"><strong>Seller: </strong>{item.seller_name}</p>
            <p className="mt-[10px] mb-[10px] ml-0 mr-0 text-[#555]"><strong>Mobile: </strong>{item.mobile}</p>
            <p className="mt-[10px] mb-[10px] ml-0 mr-0 text-[#555]"><strong>Description: </strong>{item.description}</p>
            <p className="mt-[10px] mb-[10px] ml-0 mr-0 text-[#555]"><strong>Location: </strong>{item.location}</p>
            <p className="mt-[10px] mb-[10px] ml-0 mr-0 text-[#555]"><strong>Price: </strong>{item.price}</p>
            <button className="w-[200px] h-[30px] bg-[#1b5e20] text-white rounded-[5px]">Contact Seller</button>
        </div>
    )
}

export default SingleItem