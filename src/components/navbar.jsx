import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <>
            <div className="w-full h-20 flex justify-between px-6 lg:px-32 items-center">
                <h1 className="text-[1.1rem] lg:text-[1.4rem]">Arthur Chukwuka</h1>
                <div className="lg:flex hidden gap-12 z-50">
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/">Home</Link>
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/about">About</Link>
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/projects">Projects</Link>
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/contact">Contact</Link>
                </div>
                {/* <span class="icon-[solar--hamburger-menu-outline]"></span> */}
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24">
                    <path fill="currentColor" fill-rule="evenodd" d="M20.75 7a.75.75 0 0 1-.75.75H4a.75.75 0 0 1 0-1.5h16a.75.75 0 0 1 .75.75m0 5a.75.75 0 0 1-.75.75H4a.75.75 0 0 1 0-1.5h16a.75.75 0 0 1 .75.75m0 5a.75.75 0 0 1-.75.75H4a.75.75 0 0 1 0-1.5h16a.75.75 0 0 1 .75.75" clip-rule="evenodd" />
                </svg>
                <div className="hidden flex-col lg:hidden gap-4 z-50">
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/">Home</Link>
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/about">About</Link>
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/projects">Projects</Link>
                    <Link className="border-b-2 border-transparent pb-3 px-2 text-[1.1rem] cursor-pointer active:border-b-2 active:border-black" to="/contact">Contact</Link>
                </div>
            </div>
        </>
    );
}

export default Navbar;