import * as React from "react";
import {useContext} from "react";
import {RecommendedArticleContext} from "../../../../common/RecommendedArticleContext";
import {validator} from "./utils/validator";
import {DataErrorView} from "./components/DataErrorView";
import {RecommendationArticleView} from "./components/RecArticleView/RecnArticleView";

export const FulfilledVM: React.FC = () => {
    let responseData = useContext(RecommendedArticleContext);
    const isDataValid = validator(responseData);

    if (!isDataValid) {
        return <DataErrorView/>
    }

    return <RecommendationArticleView
        id={responseData.id}
        pubDate={responseData.pubDate}
        author={responseData.author}
        title={responseData.title}
        content={responseData.content}
    />
}
