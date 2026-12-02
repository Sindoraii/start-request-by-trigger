import React, {useContext} from "react";
import {LatestNewsRawDataContext} from "../../../../commons/contexts";
import {EmptyView} from "./components/EmptyView";
import {LatestNewsView} from "./components/LatestNewsView";
import {latestNewsValidator} from "./utils/latestNewsValidator";
import {TechicalErrorView} from "./components/TechicalErrorView";

export const FullfilledVM: React.FC = () => {
    const latestNewsRawData = useContext(LatestNewsRawDataContext);
    const isValidData = latestNewsValidator(latestNewsRawData)

    if (!isValidData) {
        return <TechicalErrorView/>
    }

    if (!latestNewsRawData.length) {
        return <EmptyView/>
    }

    return <LatestNewsView latestNews={latestNewsRawData}/>
}
