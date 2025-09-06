import { useState, useEffect } from "react";
import styles from "./Products.module.scss";

function capitalizeFirstLetter(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function truncateText(text, maxLength = 100) {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
}
function Products() {
    console.log(styles["product-card"]);
    const [products, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
            .then(res => res.json())
            .then(products => {
                setProduct(products);
            })
            .finally(() => {
                setLoading(false);
            })
    }, [])

    if (loading) return <div className={styles['loadingWrapper']}>
        <p>Loading....</p>
    </div>
    return (
        <div className={styles["product-grid"]}>
            {products.map(product => (
                <div key={product.id} className={styles["product-card"]}>
                    <div className={styles["product-content"]}>
                        <p className={styles["product-id"]}>ID: {product.id}</p>
                        <h2 className={styles["product-title"]}>{capitalizeFirstLetter(product.title)}</h2>
                        <p className={styles["product-body"]}>{truncateText(product.body, 100)}</p>
                    </div>
                    <button className={styles["detail-btn"]} onClick={() => setSelectedProduct(product)}>Xem chi tiết</button>
                </div>
            ))}

            {selectedProduct && (
                <div className={styles["modal-overlay"]} onClick={() => setSelectedProduct(null)}>
                    <div className={styles["modal-content"]} onClick={e => e.stopPropagation()}>
                        <h2 className={styles["product-title"]}>{capitalizeFirstLetter(selectedProduct.title)}</h2>
                        <p>{selectedProduct.body}</p>
                        <button className={styles["close-btn"]} onClick={() => setSelectedProduct(null)}>Đóng</button>
                    </div>
                </div>
            )}
        </div>

    );
}
export default Products;