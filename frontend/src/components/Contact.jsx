const Contact = () => {
    return (
        <div className="max-w-[600px] mt-[50px] mb-[50px] mx-auto p-[20px] bg-[#ffffff] shadow-md rounded-[8px] text-center">
            <h1 className="text-[#1b5e20] mb-[10px] text-3xl">Contact Us</h1>
            <p className="text-[#333] mb-[20px]">If you have any questions or need assistance, feel free to reach out to us.</p>
            <div>
                <form className="flex flex-col gap-[15px]">
                    <label className="font-bold text-left block mb-[5px]" htmlFor="name">Name:</label>
                    <input className="w-[100%] p-[10px] border border-solid border-[#ccc] rounded-[5px] text-[16px]" type="text" id="name" />

                    <label className="font-bold text-left block mb-[5px]" htmlFor="email">Email:</label>
                    <input className="w-[100%] p-[10px] border border-solid border-[#ccc] rounded-[5px] text-[16px]" type="text" id="email" />

                    <label className="font-bold text-left block mb-[5px]" htmlFor="message">Message:</label>
                    <textarea className="w-[100%] resize-none p-[10px] border border-solid border-[#ccc] rounded-[5px] text-[16px]" id="message" rows="5"></textarea>

                    <button className="p-[10px] bg-[#1b5e20] text-white border-none rounded-[5px] cursor-pointer text-[16px] hover:bg-[#2e7d32]">Send Message</button>
                </form>
            </div>
        </div>
    )
}

export default Contact