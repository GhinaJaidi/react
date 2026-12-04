import Divider from "../divider/Divider";
import Svgviewer from "../../assets/about/svgviewer-output.svg";

function About() {
    return <div className="flex flex-col py-6 px-4 sm:px-6 md:px-9 items-center bg-[#1abc9c] text-white gap-3">
        <h2 className="text-3xl sm:text-4xl md:text-[48px] font-bold">About</h2>
        <Divider light></Divider>
        <div className="flex flex-row max-md:flex-col gap-9 w-full md:w-[80%] p-3 text-lg md:text-[20px]">
            <p>Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            <p>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
        </div>
        <a href="#" className="flex flex-row gap-3 p-4 border border-white rounded-2xl cursor-pointer">
            <img src={Svgviewer} alt="" className="w-5"/>
            <span className="text-lg md:text-[20px] font-medium">free Download!</span>
        </a>
    </div>
}

export default About;