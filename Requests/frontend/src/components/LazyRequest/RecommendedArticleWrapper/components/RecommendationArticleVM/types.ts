export type RecommendationArticleVMPropsType = {
    isDefault: boolean;
    statuses: {
        isLoading: boolean,
        error: Error | null;
    }
}
