import drobbble from "../../assets/footer/dribbble.svg";
import facebook from "../../assets/footer/facebook.svg";
import linkedin from "../../assets/footer/linkedin.svg";
import twitter from "../../assets/footer/twitter.svg";

function Footer() {
    return <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#2c3e50] text-white text-center">
        <div className="flex flex-col p-4 sm:p-6 gap-5">
            <h4 className="text-xl sm:text-2xl font-bold">Location</h4>
            <p className="text-base sm:text-lg">
                2215 John Daniel Drive <br />
                Clark, MO 65243
            </p>
        </div>

        <div className="flex flex-col p-4 sm:p-6 gap-3">
            <h4 className="text-xl sm:text-2xl font-bold">Around the Web</h4>
            <div className="flex items-center justify-center gap-2 sm:gap-3">
                <a href="#" className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 border rounded-full">
                    <img src={drobbble} alt="Dribbble" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
                </a>
                <a href="#" className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 border rounded-full">
                    <img src={facebook} alt="Facebook" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
                </a>
                <a href="#" className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 border rounded-full">
                    <img src={linkedin} alt="LinkedIn" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
                </a>
                <a href="#" className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 border rounded-full">
                    <img src={twitter} alt="Twitter" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
                </a>
            </div>
        </div>

        <div className="flex flex-col p-4 sm:p-6 gap-5">
            <h4 className="text-xl sm:text-2xl font-bold">About Freelancer</h4>
            <p className="text-base sm:text-lg max-w-md mx-auto">
                Freelance is a free to use, MIT licensed Bootstrap theme created by
                <span className="cursor-pointer border-b"> Start Bootstrap</span>.
            </p>
        </div>

        <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[#1a252f] p-4 sm:p-6 text-xs sm:text-sm font-medium">
            Copyright © Your Website 2023
        </div>

    </footer>
}

export default Footer;
