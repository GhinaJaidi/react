
import Divider from "../divider/Divider";

function Contact() {
    return <div className="flex flex-col py-6 px-4 sm:px-6 md:px-9 items-center text-[#2c3e50] gap-3">
            <h2 className="text-3xl sm:text-4xl md:text-[48px] font-bold">Contact</h2>
            <Divider />
            <form className="w-full max-w-xl text-lg sm:text-xl md:text-[24px]">

                <div className="mb-3">
                    <input className="w-full border-b p-3 rounded" type="text" placeholder="Full name" />
                </div>

                <div className="mb-3">
                    <input className="w-full border-b p-3 rounded" type="email" placeholder="Email address" />
                </div>

                <div className="mb-3">
                    <input className="w-full border-b p-3 rounded" type="tel" placeholder="Phone number" />
                </div>

                <div className="mb-3">
                    <textarea className="w-full border-b p-3 rounded" placeholder="Enter your message here..." />
                </div>

                <button className="bg-[#1abc9c] text-white px-6 py-3 rounded-2xl cursor-pointer">
                    Send
                </button>

            </form>
        </div>
}

export default Contact;
