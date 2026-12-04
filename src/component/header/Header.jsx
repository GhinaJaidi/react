import menu from "../../assets/header/menu.svg";

function Header() {
    return (
        <header className="flex flex-row bg-[#2c3e50] py-5 px-4 sm:px-6 md:px-9 text-white justify-between items-center">
            <div>
                <a href="#" className="text-xl md:text-2xl lg:text-[28px] font-bold">
                    START BOOTSTRAP
                </a>
            </div>

            <nav className="hidden md:block font-bold leading-6">
                <ul className="flex flex-row gap-6">
                    <li>
                        <a href="#">PORTFOLIO</a>
                    </li>
                    <li>
                        <a href="#">ABOUT</a>
                    </li>
                    <li>
                        <a href="#">CONTACT</a>
                    </li>
                </ul>
            </nav>

            <img
                src={menu}
                alt="menu"
                className="block md:hidden w-7 sm:w-8 cursor-pointer"
            />
        </header>
    );
}

export default Header;