import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <>
            <div className="w-full h-[90vh] lg:px-32 px-6 flex justify-between items-center">
                <div className="lg:w-2/5 w-full">
                    <p className="text-amber-400 font-medium lg:text-[1.2rem]">Frontend Developer</p>
                    <h1 className="lg:text-5xl text-3xl font-medium my-4">Hello, my name is <br />Arthur Chukwuka</h1>
                    <p className="lg:w-12/12 w-full text-[1.2rem] text-gray-500 my-4 ">I am  a  Passionate Frontend developer and an aspiring Fullstack developer, with strong frontend expertise in React, Redux, and TypeScript. I am Dedicated to building
                    impactful digital experiences, whether it's platforms for local services, job boards for
                    artisans, or tools that reduce everyday friction. Currently learning Node.js, Express, and MongoDB
                    while on a mission to create tech that serves people, not just impresses.</p>
                    <div className="flex gap-4 my-4">
                        <Link className="flex items-center border-[.1rem] border-amber-300 rounded-[6px] px-4 py-2 font-medium cursor-pointer active:bg-white active:border-black bg-amber-300" to="/projects">Projects</Link>
                        <a href="https://linkedin.com/in/chukwuka-arthur-894247296" rel="noopener noreferrer"target="_blank" className="flex items-center border-[.1rem] rounded-[6px] px-4 py-2 font-medium cursor-pointer active:bg-amber-300 active:border-transparent">Linkedin</a>
                        <a className="flex items-center border-[.1rem] rounded-[6px] px-4 py-2 font-medium cursor-pointer active:bg-amber-300 active:border-transparent" href="/src/assets/Arthur_Chukwuka_Frontend_CV_Updated.pdf" download target="_blank">Download Resume</a>

                    </div>
                </div>
                <img src="/src/assets/profile.png" alt="Profile" className="hidden  lg:block w-[40rem] h-[40rem] rounded-[28rem]"/>
            </div>
        </>
    );
}

export default Hero;