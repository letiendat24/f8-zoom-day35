import { useState, useEffect } from "react";
import styles from "./Profile.module.scss";
function Profile() {
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users/1")
            .then((res) => res.json())
            .then((user) => {
                setUser(user);
            })
            .finally(() => {
                setLoading(false);
            })
    }, []);

    if (loading) return <p className={styles.loading}>Loading...</p>;
    return (
        <>
            <div className={styles["profile-page"]}>
                <h1 className={styles.titleProfile}>Profile Card</h1>
                <div className={styles.card}>
                    <img className={styles.avatar} src="https://i.pravatar.cc/150?img=3" alt="Avatar" />
                    <div className={styles.info}>
                        <p><span>Name:</span> {user.name}</p>
                        <p><span>Username:</span> {user.username}</p>
                        <p><span>Email:</span> {user.email}</p>
                        <p><span>Phone:</span> {user.phone}</p>
                        <p><span>Website:</span> {user.website}</p>
                        <p><span>Address:</span> {user.address?.street}, {user.address?.city}</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Profile;