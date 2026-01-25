type NavbarProps = {
    title: string
}

export default function Navbar({title}: NavbarProps){
    return(
        <header className="flex items-center justify-between px-8 py-4 border-b">
            <h1 className="text-xl font-bold">
                {title}
            </h1>

            <nav className="space-x-6 text-gray-600">
            <a href="#">Home</a>
            <a href="#">Product</a>
            <a href="#">Cart</a>
            </nav>

        </header>

    )
}