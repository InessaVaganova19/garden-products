import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import CartIcon from "../CartIcon";
import Logo from "../Logo";
import styles from "./index.module.css";
// import { ShoppingCart } from "lucide-react";
import { selectCartItems } from '../../store/cartSlice';

function Header() {
    const navLinks = [
        { to: "/", label: "Main Page" },
        { to: "/categories", label: "Categories" },
        { to: "/products", label: "All Products" },
        { to: "/sales", label: "All Sales" },
    ];

    const cartItems = useSelector(selectCartItems);

    return (
        <header className={styles.header}>
            <nav className={styles.nav} role="navigation">
                <div className={styles.container}>
                    <Logo />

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

                    <CartIcon value={cartItems.length} />
                </div>
            </nav>
        </header>
    );
}

export default Header;
