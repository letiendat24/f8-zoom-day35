import { NavLink } from "react-router";
import styles from "./Navigation.module.scss"


const navItems = [
    {
        to: "/",
        title: "Home"
    },
    {
        to: "/counter",
        title: "Counter"
    },
    {
        to: "/comment",
        title: "Comment"
    },
    {
        to: "/products",
        title: "Products"
    },
    {
        to: "/profile",
        title: "Profile"
    },
    {
        to: "/todo",
        title: "Todo"
    },
    {
        to: "/weather",
        title: "Weather"
    },
    {
        to: "/buttons",
        title: "Buttons"
    },
]

function Navigation() {
    return <nav className={styles.navContainer}>
        <ul>
            {navItems.map((item, idx) => (
                <li key={idx}>
                    <NavLink className={({isActive}) => isActive ? styles.active : ""} to={item.to}>{item.title}</NavLink>
                </li>
            ))}
        </ul>
    </nav>
}

export default Navigation;