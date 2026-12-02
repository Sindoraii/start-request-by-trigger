import * as React from "react";
import {useApiRequestor} from "./hooks/useApiRequestor";
import styles from "./styles.module.css";
import {RecommendedArticleContext} from "./common/RecommendedArticleContext";
import {useState} from "react";
import {RecommendationArticleVM} from "./components/RecommendationArticleVM";

export const RecommendedArticleWrapper = () => {
    const ENDPOINT_GET_RECOMMENDATION_ARTICLE = "http://localhost:3000/article?random=true"
    const {responseData, statuses, retry} = useApiRequestor(ENDPOINT_GET_RECOMMENDATION_ARTICLE);
    const [isDefault,setIsDefault] = useState<boolean>(true);

    const onClickHandler = () => {
        setIsDefault(false);
        retry();
    }

    return (
        <RecommendedArticleContext value={responseData}>
            <section className={styles.container}>
                <h2 className={styles.title}>
                    Recommended article
                </h2>
                <article className={styles.content}>
                    <RecommendationArticleVM isDefault={isDefault} statuses={statuses}/>
                    <button
                        disabled={statuses.isLoading}
                        onClick={onClickHandler}
                    >
                        Get article
                    </button>
                </article>
            </section>
        </RecommendedArticleContext>
    )
}
