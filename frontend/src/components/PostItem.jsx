import { useState } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router"

const PostItem = () => {

    const user = useSelector(store => store.storeSlice.user)
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        userId: user.userId,
        product_name: "",
        price: "",
        seller_name: user.name,
        mobile: "",
        location: "",
        category: "",
        description: ""
    })
    const [image, setImage] = useState(null)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleImageChange = (e) => {
        setImage(e.target.files[0])
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const data = new FormData()
        Object.entries(formData).forEach(([Key, value]) => {
            data.append(Key, value)
        })
        data.append('image', image)

        try {
            const res = await axios.post('http://localhost:3000/api/items/add', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
            alert('Item posted!')
            console.log(res.data);
            navigate("/")
        } catch (error) {
            console.error('Upload error: ', error)
        }
    }

    return (
        <div className="flex justify-center items-center pt-[60px] pb-[60px] pl-[20px] pr-[20px] bg-[#e8f5e9] min-h-[80vh]">
            <div className="bg-white pt-[30px] pb-[30px] pl-[40px] pr-[40px] rounded-[12px] max-w-[600px] w-[100%] shadow-2xl">
                <h2 className="text-[#2e7d32] mb-[10px] text-center text-2xl">📦 Post a New Item</h2>
                <p className="text-center mb-[25px] text-[#555] text-[14px]">Fill in the details below to sell your item</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-[20px]">
                        <label className="block mb-[6px] font-bold text-[#2e7d32]">Product Name</label>
                        <input onChange={handleChange} name="product_name" className="w-[100%] focus:border-[#2e7d32] focus:outline-none p-[12px] border border-solid border-[#ccc] rounded-[6px] text-[15px]" type="text" />
                    </div>
                    <div className="mb-[20px]">
                        <label className="block mb-[6px] font-bold text-[#2e7d32]">Price (₹)</label>
                        <input onChange={handleChange} name="price" className="w-[100%] focus:border-[#2e7d32] focus:outline-none p-[12px] border border-solid border-[#ccc] rounded-[6px] text-[15px]" type="number" />
                    </div>
                    <div className="mb-[20px]">
                        <label className="block mb-[6px] font-bold text-[#2e7d32]">Mobile Number</label>
                        <input onChange={handleChange} name="mobile" className="w-[100%] focus:border-[#2e7d32] focus:outline-none p-[12px] border border-solid border-[#ccc] rounded-[6px] text-[15px]" type="text" />
                    </div>
                    <div className="mb-[20px]">
                        <label className="block mb-[6px] font-bold text-[#2e7d32]">Location</label>
                        <input onChange={handleChange} name="location" className="w-[100%] focus:border-[#2e7d32] focus:outline-none p-[12px] border border-solid border-[#ccc] rounded-[6px] text-[15px]" type="text" />
                    </div>
                    <div>
                        <div className="mb-[20px]">
                            <label className="block mb-[6px] font-bold text-[#2e7d32]" htmlFor="category">Choose Category</label>
                        </div>
                        <select onChange={handleChange} id="category" name="category" className="block top-[100%] left-0 text-black shadow-2xl p-[10px] rounded-[5px] min-w-[150px]">
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="" disabled selected>Select Category</option>
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="Electronics">Electronics</option>
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="Furniture">Furniture</option>
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="Clothing">Clothing</option>
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="Books">Books</option>
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="Sports">Sports</option>
                            <option className="p-[8px] cursor-pointer hover:bg-[#a5d6a7]" value="Vehicles">Vehicles</option>
                        </select><br />
                    </div>
                    <div className="mb-[20px]">
                        <label className="block mb-[6px] font-bold text-[#2e7d32]">Description</label>
                        <textarea onChange={handleChange} name="description" className="w-[100%] focus:border-[#2e7d32] focus:outline-none p-[12px] border border-solid border-[#ccc] rounded-[6px] text-[15px]" rows="3" placeholder="Tell us more..."></textarea>
                    </div>
                    <div className="mb-[20px]">
                        <label className="block mb-[6px] font-bold text-[#2e7d32]">Upload Product Image</label>
                        <input onChange={handleImageChange} className="w-[100%] focus:border-[#2e7d32] focus:outline-none p-[12px] border border-solid border-[#ccc] rounded-[6px] text-[15px]" type="file" accept="image/*" />
                    </div>
                    <button className="bg-[#2e7d32] text-white p-[14px] w-[100%] border-none text-[16px] rounded-[6px] cursor-pointer hover:bg-[#1b5e20]">🚀 Post Item</button>
                </form>
            </div>
        </div>
    )
}

export default PostItem