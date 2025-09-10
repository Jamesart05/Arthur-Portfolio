const ProjectList = () => {
    return (
        <>
            <main className="flex flex-col items-center justify-center mb-32">
                <h2 className="w-full text-center text-5xl font-[400] relative inline-block my-24">Projects <span className="block w-20 h-[3px] bg-amber-300 mx-auto mt-3"></span></h2>
                <div className="flex flex-col lg:gap-32 gap-64 items-center justify-center">
                    <div className="lg:w-[1000px] w-fit lg:max-h-[600px] max-h-[720px] gap-[8px] rounded-2xl lg:flex flex flex-col items-center justify-center bg-white py-12">
                        <div className="lg:w-[496px] w-[28rem] lg:flex flex-col lg:items-start items-center justify-center px-12">
                            <h2 className="text-4xl font-[400]">Space Tourism</h2>
                            <p className="text-[1.1rem] my-8 text-gray-500">I created this project in order to practice my react components, props and usestate skills. It is a simple single paged website.</p>
                            <a className="border px-4 py-2 rounded-3xl font-medium hover:bg-amber-300" target="blank" href="https://jamesart05.github.io/space-tourism/">View project</a>
                        </div>
                        <img className="lg:max-w-[32rem] w-[22rem] lg:h-[24rem] lg:mt-0 mt-6 rounded-2xl lg:rounded-br-2xl lg:rounded-tr-2xl" src="/src/assets/pexels-elly-fairytale-3823207 1 (1).png" alt="" />
                    </div>
                    <div className="lg:w-[1000px] w-fit lg:max-h-[600px] max-h-[720px] gap-[8px] rounded-2xl lg:flex flex flex-col items-center justify-center bg-white py-12">
                        <img className="lg:max-w-[32rem] w-[22rem] lg:h-[24rem] h-[24rem] lg:mt-0 mt-6 rounded-2xl lg:rounded-br-2xl lg:rounded-tr-2xl" src="/src/assets/Rectangle 7 (1).png" alt="" />
                        <div className="lg:w-[496px] w-[28rem] lg:flex flex-col lg:items-start items-center justify-center px-12">
                            <h2 className="text-4xl font-[400]">Space Tourism</h2>
                            <p className="text-[1.1rem] my-8 text-gray-500">I created this project in order to practice my react components, props and usestate skills. It is a simple single paged website.</p>
                            <a className="border px-4 py-2 rounded-3xl font-medium hover:bg-amber-300" target="blank" href="https://jamesart05.github.io/space-tourism/">View project</a>
                        </div>
                    </div>
                    <div className="lg:w-[1000px] w-fit lg:max-h-[600px] max-h-[1020px] gap-[8px] rounded-2xl lg:flex flex flex-col items-center justify-center bg-white py-12">
                        <div className="lg:w-[496px] w-[28rem] lg:flex flex-col lg:items-start items-center justify-center px-12">
                            <h2 className="text-4xl font-[400]">Space Tourism</h2>
                            <p className="text-[1.1rem] my-8 text-gray-500">I created this project in order to practice my react components, props and usestate skills. It is a simple single paged website.</p>
                            <a className="border px-4 py-2 rounded-3xl font-medium hover:bg-amber-300" target="blank" href="https://jamesart05.github.io/space-tourism/">View project</a>
                        </div>
                        <img className="lg:max-w-[32rem] w-[22rem] lg:h-[24rem] lg:mt-0 mt-6 rounded-2xl lg:rounded-br-2xl lg:rounded-tr-2xl" src="/src/assets/Rectangle 7.png" alt="" />
                    </div>
                </div>
            </main>
        </>
    );
}

export default ProjectList;