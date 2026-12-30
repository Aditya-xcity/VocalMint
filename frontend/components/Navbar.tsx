// all the code has been written by
//me only no ai has been used to generate the code

// Comments are for my understanding.

// Link eek Next.js ka component hai jisse hum
// pages navigate karte hai bina full page reload ke.

import Link from "next/link";

// Creating a React component
// Component ke naam capital se start hote hai.

export default function Navbar()
{
    // Ab mein navigation items store karunga.

    const links = [
        {name: "Home", href: "/"},
        {name: "Learn", href: "/learn"},
        {name: "Practice", href: "/practice"},
        {name: "Profile", href: "/profile"},
    ];

    // name user ko dikhta hai aur href destination hai.

    // Return statement React ko batata hai
    // ki screen par kya display karna hai.

    return (
        <nav className="fixed bottom-0 left-0 z-50 w-full border bg-white md:top-0 md:h-screen md:w-60">

            <h1 className="hidden p-6 text-2xl font-bold text-gray-900 md:block">
                VocalMint
            </h1>

            <div className="flex justify-around p-3 md:flex-col md:gap-3">

                {/* Map har object ke liye ek Link banata hai */}

                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="rounded-xl px-4 py-3 font-semibold text-gray-700 hover:bg-lime-100"
                    >
                        {link.name}
                    </Link>
                ))}

            </div>

        </nav>
    );
}