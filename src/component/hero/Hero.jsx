import avatar from "../../assets/hero/heroImg.svg";
import Divider from "../divider/Divider";

function Hero() {
    return <section className="flex flex-col items-center justify-center py-5 px-9
     bg-cyan-400 gap-6 text-white">
        <img src={avatar} alt="Avatar" className="w-48" />
        <h1 className="text-[64px] font-bold">START BOOTSTRAP</h1>
        <Divider light></Divider>
        <p className="text-[24px] font-medium">Graphic Artist - Web Designer - Illustrator</p>
    </section>
}

export default Hero;