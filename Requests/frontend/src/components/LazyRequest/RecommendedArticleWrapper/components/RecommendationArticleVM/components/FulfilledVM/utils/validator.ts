import type {Article} from "../../../../../hooks/useApiRequestor/types";

export const validator = (data:Article) => {
    if(!data) return false;

    return !!(data.id && data.pubDate && data.title && data.author && data.content);
}
