import PropTypes from "prop-types";
import clsx from "clsx";

import styles from "./Button.module.scss";


function Buttons({
    primary = false,
    rounded = false,
    bordered = false,
    href,
    size = "medium",
    children,
    className = "",
    onClick,
    disabled = false,
    loading = false,
    ...passProps
}) {
    // console.log(passProps);
    const classNames = clsx(styles.wrapper, className, styles[size], {
        [styles.primary]: primary,
        [styles.rounded]: rounded,
        [styles.bordered]: bordered,
        [styles.disabled]: disabled,
        [styles.loading]: loading,
    })
    console.log(className)
    const Component = href ? "a" : "button";

    const props = {
        ...passProps,
    };
    // Nếu disabled hoặc loading thì bỏ onClick
    if (onClick && !disabled && !loading) {
        props.onClick = onClick;
    }
    return <Component {...props} className={clsx(classNames)} href={href}>
        {children}
    </Component>
}
Buttons.propTypes = {
    children: PropTypes.node.isRequired,
    title: PropTypes.string,
    primary: PropTypes.bool,
    rounded: PropTypes.bool,
    bordered: PropTypes.bool,
    href: PropTypes.string,
    size: PropTypes.string,
    className: PropTypes.string,
    onclick: PropTypes.func,
    disabled: PropTypes.bool,
    loading: PropTypes.bool,
}
export default Buttons