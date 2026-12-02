import  {useContext} from "react";
import {LatestNewsRawDataContext} from "../../../../commons/contexts";
import {EmptyView} from "./components/EmptyView";
import {LatestNewsView} from "./components/LatestNewsView";
import {latestNewsValidator} from "./utils/latestNewsValidator";
import {TechnicalErrorView} from "./components/TechnicalErrorView";

export const FullfilledVM = () => {
    const latestNewsRawData = useContext(LatestNewsRawDataContext);
    const isValidData = latestNewsValidator(latestNewsRawData)

    if (!isValidData) {
        return <TechnicalErrorView/>
    }

    if (!latestNewsRawData.length) {
        return <EmptyView/>
    }

    return <LatestNewsView latestNews={latestNewsRawData}/>
}
