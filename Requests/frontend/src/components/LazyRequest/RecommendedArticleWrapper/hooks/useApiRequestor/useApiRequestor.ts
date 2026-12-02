import {useState} from "react";
import type {Article} from "./types";

export const useApiRequestor = (endpoint:string) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);
    const [responseData, setResponseData] = useState<Article | null>(null);

    const getRecommendationArticle = async (): Promise<Article | null> => {
        let article: Article | null = null;

        await fetch(endpoint)
            .then((response) => {
                return  response.json();
            })
            .then((data) => {
                article = data
            })
            .catch((error) => {
                throw new Error(error)
            })
        return article;
    }


    async function retry(): Promise<void> {
        try {
            setIsLoading(true);
            setResponseData(null); // clear prev state
            setError(null);
            let article = await getRecommendationArticle();
            setResponseData(article);
        } catch (e) {
            setIsLoading(false);
            setResponseData(null);
        } finally {
            setIsLoading(false);
        }
    }

    return {
        responseData: responseData,
        statuses: {
            isLoading: isLoading,
            error: error
        },
        retry: retry
    }
}
