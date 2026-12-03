

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between border-b bg-gray-300 ">
            <h1 className="m-2 p-2 flex justify-center"><b>TASKMAN</b></h1>
            <div className="flex flex-1 items-center justify-center gap-8 m-2 p-2 ">
                <h1>head1</h1>
                <h1>head1</h1>
                <h1>head1</h1>
            </div>
            <h1 className="m-2 p-2 flex items-center justify-center">
                <div className="bg-gray-600 rounded-full p-2 text-white  ">
                    U
                </div>
                profile
            </h1>
        </nav>
    )
}

