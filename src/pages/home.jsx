import Hero from "../components/hero";
import ProjectList from "../components/projects";

const Home = () => {
    return (
        <div className="home overflow-x-hidden">
            <Hero />
            <ProjectList/>
        </div>
    );
}

export default Home;