import { NavLink } from "react-router";
import Navigation from "../../components/Navigation";
import styles from "./Home.module.scss";
function Home() {
    return (
        <div className={styles.main}>
            <h1 className={styles["heading-home"]}>Chào mừng đến với F8 React Day 35</h1>
        </div>
    )
}

export default Home;