import * as React from "react";
import styles from "./styles.module.css";

export const RequestErrorView: React.FC = () => {
    return (
        <p className={styles.errorText}>Sorry, a server error has occurred</p>
    )
}
