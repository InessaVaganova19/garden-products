import React from "react";
import { NavLink } from "react-router-dom";
import CartIcon from "../CartIcon";
import Logo from "../Logo";
import styles from "./index.module.css";
// import { ShoppingCart } from "lucide-react";

function Header() {
    const navLinks = [
        { to: "/", label: "Main Page" },
        { to: "/categories", label: "Categories" },
        { to: "/products", label: "All Products" },
        { to: "/sales", label: "Sales" },
    ];

    return (
        <header>
            <nav className={styles.nav} role="navigation">
                <div className={styles.container}>
                    <Logo />

                    {/* Navigation Links */}
                    <div className={styles.links}>
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                // className={({ isActive }) =>
                                //     `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                //         isActive
                                //             ? "text-green-600 bg-green-50"
                                //             : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                                //     }`
                                // }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>

                    <CartIcon value={63} />
                </div>
            </nav>
        </header>
    );
}

export default Header;
