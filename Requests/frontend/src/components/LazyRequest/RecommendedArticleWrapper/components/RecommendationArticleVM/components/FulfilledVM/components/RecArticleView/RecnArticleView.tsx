import * as React from "react";
import type {Article} from "../../../../../../hooks/useApiRequestor/types";
import {getMaxContentBySize} from "./utils/getMaxContentBySize";
import {format} from "date-fns/format";
import styles from "./styles.module.css";

export const RecommendationArticleView: React.FC<Article> = (props) => {
    const {id, pubDate, author, title, content} = props;
    const MAX_SIZE_CONTENT = 500;
   const textContent = getMaxContentBySize(MAX_SIZE_CONTENT,content);
   const formattedDate = format(pubDate,'yyyy-MM-dd');

    return (
        <section>
            <h4>
                {title}
            </h4>
            <p>
                {textContent}
            </p>
            <a href={""} target={'_blank'}>Read more</a>
            <article className={styles.footer}>
                <time dateTime={formattedDate}>{formattedDate}</time>
                <p>{author}</p>
            </article>
        </section>
    )
}
