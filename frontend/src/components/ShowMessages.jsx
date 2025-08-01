const ShowMessages = () => {
    return (
        <div className="max-w-[900px] mt-[40px] mb-[40px] ml-auto mr-auto pt-0 pb-0 pl-[20px] pr-[20px]">
            <h1 className="text-3xl text-[#2d572c] font-bold text-center mb-[30px]">Messages from Buyers</h1>
            <div className="flex flex-col gap-[20px]">
                <div className="bg-[#f9fdf9] border-l-[6px] border-l-[#2d572c] pt-[15px] pb-[15px] pl-[20px] pr-[20px] shadow-2xl rounded-[6px]">
                    <p className="mt-[8px] mb-[8px] ml-0 mr-0 text-[16px]"><strong>Product Id: </strong>22</p>
                    <p className="mt-[8px] mb-[8px] ml-0 mr-0 text-[16px]"><strong>Buyer: </strong>Vijay</p>
                    <p className="mt-[8px] mb-[8px] ml-0 mr-0 text-[16px]"><strong>Mobile No: </strong>1234567898</p>
                    <p className="mt-[8px] mb-[8px] ml-0 mr-0 text-[16px]"><strong>Message: </strong></p>
                    <div className="bg-[#e9f5e9] p-[12px] rounded-[5px] mt-[10px] mb-[10px] ml-0 mr-0 italic">Hii</div>
                    <span className="text-[13px] text-[#666] block mt-[8px] text-right">2025-04-07 16:59:19</span>
                </div>
            </div>
            {/* <p className="text-center text-[#999] italic">No messages yet.</p> */}
        </div>
    )
}

export default ShowMessages