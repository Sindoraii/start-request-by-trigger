import type {LatestNewsType} from "../../../../../hooks/useApiRequestor/types";

export const latestNewsValidator = (news:LatestNewsType[]):boolean => {
    if(!Array.isArray(news)) return false;
    let result = false;

    news.every((item) => {
        result = !!(item.id && item.pubDate && item.leadText && item.title);
    })
    return result;
}
