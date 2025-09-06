import { useState } from "react";

import styles from "./Counter.module.scss";
function Counter() {
    const [value, setValue] = useState(0);
    console.log(styles);
    return (<>
        <div className={styles["counter-page"]}>

            <div className={styles.counter}>
                <div className={styles.result} style={{ color: value > 0 ? 'green' : value < 0 ? 'red' : 'gray' }}>
                    <h1 className={styles.countDis}>{value}</h1>
                    <span className={styles.textResult}>{value > 0 ? 'Dương' : value < 0 ? 'Âm' : 'Bằng không'}</span>
                </div>
                <div className={styles.btnGroup}>
                    <button  className={`${styles.decrease} ${styles["button-counter"]}`} onClick={() => setValue(value - 1)}>
                        Decrease
                    </button>
                    <button className={`${styles.reset} ${styles["button-counter"]}`} onClick={() => setValue(0)}>Reset</button>
                    <button className={`${styles.increase}  ${styles["button-counter"]}`} onClick={() => setValue(value + 1)}>Increase</button>
                </div>
            </div>
        </div>
    </>)
}

export default Counter;