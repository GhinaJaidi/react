
function Footer() {
    return (
        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-blue-900 text-white text-center">

            <div className="flex flex-col p-6 gap-5">
                <h4 className="text-2xl font-bold">Location</h4>
                <p className="text-lg">
                    2215 John Daniel Drive <br />
                    Clark, MO 65243
                </p>
            </div>

            <div className="flex flex-col p-6 gap-5">
                <h4 className="text-2xl font-bold">Around the Web</h4>
                <p className="text-lg">
                    2215 John Daniel Drive <br />
                    Clark, MO 65243
                </p>
            </div>

            <div className="flex flex-col p-6 gap-5">
                <h4 className="text-2xl font-bold">About Freelancer</h4>
                <p className="text-lg max-w-md mx-auto">
                    Freelance is a free to use, MIT licensed Bootstrap theme created by
                    <span className="cursor-pointer border-b"> Start Bootstrap</span>.
                </p>
            </div> 

            <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-blue-950 p-6 text-sm font-medium">
                Copyright © Your Website 2023
            </div>

        </footer>
    );
}

export default Footer;
