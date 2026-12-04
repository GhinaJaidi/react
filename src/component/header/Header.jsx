import menu from "../../assets/header/menu.svg";

function Header() {
    return <header className="flex flex-row bg-blue-950 py-5 px-9 text-white justify-between items-center">
        <div>
            <a href="#" className="max-md:text-[20px] text-[28px] font-bold">START BOOTRTRAP</a>
        </div>

        <nav className="max-md:hidden font-bold leading-6">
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
    <img src={menu} alt="menu" className="md:hidden w-8"/>
    </header>
}

export default Header;