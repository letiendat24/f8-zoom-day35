import Button from "../../components/Button";
import styles from "./Buttons.module.scss";
function Buttons() {
    return (
        <>
            <h1 className={styles['title-buttons']}>Buttons Collection</h1>
            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Basic Button</h2>
                <Button>Click me</Button>
            </div>
            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Primary Button</h2>
                <Button primary>Primary Button</Button>
            </div>
            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Link Button</h2>
                <Button href="https://google.com" target="_blank">
                    Go to Google
                </Button>
            </div>
            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Button với Variants</h2>
                <Button primary rounded>Primary Rounded</Button>
                <Button bordered>Bordered</Button>
                <Button rounded>Rounded</Button>
            </div>

            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Button với onClick</h2>
                <Button onClick={() => alert('Clicked!')}>
                    Click Alert
                </Button>
            </div>

            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Disabled Buttons</h2>
                <Button disabled onClick={() => alert('Should not show')}>
                    Disabled Button
                </Button>
            </div>

            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Loading Button</h2>
                <Button loading onClick={() => console.log('Should not log')}>
                    Loading Button
                </Button>
            </div>

            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Disabled Button</h2>
                <Button size="small">Small</Button>
                <Button size="medium">Medium</Button>
                <Button size="large">Large</Button>
            </div>

            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Custom className</h2>
                <Button className={styles['my-custom-class']} primary>
                    Custom Styled
                </Button>
            </div>

            <div className={styles["box-buttons"]}>
                <h2 className={styles["button-heading"]}>Button với Icon</h2>
                <Button primary>
                    <span>📧</span> Send Email
                </Button>
            </div>
        </>
    )
}

export default Buttons