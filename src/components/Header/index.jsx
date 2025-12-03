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
                                className={({ isActive }) =>
                                    `${styles.link} ${
                                        isActive ? styles.linkActive : ""
                                    }`
                                }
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
