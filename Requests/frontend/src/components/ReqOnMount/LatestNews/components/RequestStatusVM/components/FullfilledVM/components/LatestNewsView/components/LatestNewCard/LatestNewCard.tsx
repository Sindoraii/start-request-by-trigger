import type {LatestNewsType} from "../../../../../../../../hooks/useApiRequestor/types";
import {format} from "date-fns/format";
import styles from "./styles.module.css";

export const LatestNewCard = (props:LatestNewsType) => {
    const {pubDate, title, leadText, id} = props;
    const formattedDate = format(pubDate,'yyyy-MM-dd');

    return (
        <article id={id} className={styles.card}>
            <header>
                <time dateTime={formattedDate}>{formattedDate}</time>
                <h4>{title}</h4>
            </header>
            <p>{leadText}</p>
        </article>
    )
}
