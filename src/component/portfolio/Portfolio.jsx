import Divider from "../divider/Divider";
function Portfolio() {
    return <section className="text-blue-950 flex flex-col py-5 px-9 items-center">
        <h2 className="text-[48px] font-bold">Portfolio</h2>
        <Divider></Divider>
        <div className="grid grid-cols-3 max-md:grid-cols-2 gap-6">
            <div class="card cursor-pointer">
                <img src="./src/assets/portfolio/card_1.png" alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src="./src/assets/portfolio/card_2.png" alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src="./src/assets/portfolio/card_3.png" alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src="./src/assets/portfolio/card_4.png" alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src="./src/assets/portfolio/card_5.png" alt="" className="w-full rounded-2xl"/>
            </div>
            <div class="card cursor-pointer">
                <img src="./src/assets/portfolio/card_6.png" alt="" className="w-full rounded-2xl"/>
            </div>
        </div>
        
    </section>
}

export default Portfolio;