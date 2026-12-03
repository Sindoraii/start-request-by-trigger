import type {RecommendationArticleVMPropsType} from "./types";
import {DefaultView} from "./components/DefaultView";
import {LoadingView} from "./components/LoadingView";
import {RequestErrorView} from "./components/RequestErrorView";
import {FulfilledVM} from "./components/FulfilledVM";

export const RecommendationArticleVM= (props:RecommendationArticleVMPropsType) => {
    const {isDefault, statuses} = props;

    if (isDefault) {
        return <DefaultView/>
    }

    if (statuses.isLoading) {
        return <LoadingView/>
    }

    if (statuses.error) {
        return <RequestErrorView/>
    }

    return <FulfilledVM/>
}
