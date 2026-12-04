import Divider from "../divider/Divider";
import card_1 from "../../assets/portfolio/card_1.png";
import card_2 from "../../assets/portfolio/card_2.png";
import card_3 from "../../assets/portfolio/card_3.png";
import card_4 from "../../assets/portfolio/card_4.png";
import card_5 from "../../assets/portfolio/card_5.png";
import card_6 from "../../assets/portfolio/card_6.png";

function Portfolio() {
    return <section className="text-[#2c3e50] flex flex-col py-5 px-4 sm:px-6 md:px-9 items-center">
        <h2 className="text-3xl sm:text-4xl md:text-[48px] font-bold">Portfolio</h2>
        <Divider></Divider>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
            <div class="card cursor-pointer">
                <img src={card_1} alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src={card_2} alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src={card_3} alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src={card_4} alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src={card_5} alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src={card_6} alt="" className="w-full rounded-2xl"/>
            </div>
        </div>
        
    </section>
}

export default Portfolio;