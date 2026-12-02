import {useState} from "react";
import type {LatestNewsType} from "./types";

export const useApiRequestor = (endpoint:string) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);
    const [latestNews, setLatestNews] = useState<LatestNewsType[] | []>([]);

    const getLatestNews = async (): Promise<LatestNewsType[] | []> => {
        let latestNews: LatestNewsType[] | [] = [];

        await fetch(endpoint)
            .then((response) => {
                return  response.json();
            })
            .then((data) => {
                latestNews= data

            })
            .catch((error) => {
                throw new Error(error)
            })
        return latestNews;
    }


    async function retry(): Promise<void> {
        try {
            setIsLoading(true);
            setLatestNews([]); // clear prev state
            setError(null);
            let latestNews = await getLatestNews();
            setLatestNews(latestNews);
        } catch (e) {
            setIsLoading(false);
            setLatestNews([])
        } finally {
            setIsLoading(false);
        }
    }

    return {
        latestNews: latestNews,
        statuses: {
            isLoading: isLoading,
            error: error
        },
        retry: retry
    }
}
