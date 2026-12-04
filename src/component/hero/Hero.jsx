import avatar from "../../assets/hero/heroImg.svg";
import Divider from "../divider/Divider";

function Hero() {
    return (
        <section className="flex flex-col items-center justify-center py-10 px-4 sm:px-6 md:px-9 bg-[#1abc9c] gap-6 text-white">
            <img
                src={avatar}
                alt="Avatar"
                className="w-40 sm:w-44 md:w-48"
            />

            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold text-center">
                START BOOTSTRAP
            </h1>

            <Divider light />

            <p className="text-lg sm:text-xl lg:text-2xl font-medium text-center">
                Graphic Artist - Web Designer - Illustrator
            </p>
        </section>
    );
}

export default Hero;