import { useState, useEffect } from "react";
import styles from "./Comments.module.scss";
function handleName(str) {
    const arr = str.split(" ");
    let res = [];
    for (let i = 0; i < arr.length; i++) {
        res.push(arr[i]);
        if (i !== arr.length - 1) {
            res.push("+");
        }
    }
    return res.join("");

}
function Comment() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [inputValue, setInputValue] = useState({
        id: 0,
        name: "",
        email: "",
        body: ""
    });

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
            .then(res => res.json())
            .then(comments => setComments(comments))
            .finally(() => {
                setLoading(false);
            })
    }, [])
    let id = comments.length;
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setInputValue({ ...inputValue, [name]: value, id: ++id });
    }


    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue) {
            setComments([inputValue, ...comments]);
            setInputValue({
                name: "",
                email: "",
                body: ""
            })
        }
    };
    return (
        <div className={styles.commentBox}>
            <h1 className={styles.commentTitle}>Comment System</h1>
            {loading ? (
                <div className={styles.loadingWrapper}>
                    <p>Đang tải bình luận...</p>
                </div>
            ) : (
                <>
                    {comments.map(item => (
                        <div className={styles.comment} key={item.id}>
                            <img
                                src={`https://ui-avatars.com/api/?name=${handleName(item.name)}&background=random`}
                                alt="avatar"
                            />
                            <div className={styles.commentContent}>
                                <div className={styles.commentHeader}>
                                    {item.name} <span>{item.email}</span>
                                </div>
                                <div className={styles.commentBody}>{item.body}</div>
                                <div className={styles.commentTime}>2 giờ trước</div>
                            </div>
                        </div>
                    ))}

                    <form className={styles.commentForm} onSubmit={handleSubmit}>
                        <h3>Thêm bình luận mới</h3>
                        <input name="name" value={inputValue.name} onChange={handleInputChange} type="text" placeholder="Tên của bạn" required />
                        <input name="email" value={inputValue.email} onChange={handleInputChange} type="email" placeholder="Email của bạn" required />
                        <textarea name="body" value={inputValue.body} onChange={handleInputChange} rows="4" placeholder="Nội dung bình luận..." required></textarea>
                        <button type="submit">Gửi bình luận</button>
                    </form>
                </>
            )}
        </div>
    )


}


export default Comment;