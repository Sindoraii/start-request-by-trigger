import * as React from "react";
import styles from "./styles.module.css";

export const DataErrorView: React.FC = () => {
    return (
        <p className={styles.errorText}>Sorry, data are invalid</p>
    )
}
