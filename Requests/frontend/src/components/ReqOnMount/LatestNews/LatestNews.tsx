import React, {useEffect} from "react";
import {useApiRequestor} from "./hooks/useApiRequestor";
import {RequestStatusVM} from "./components/RequestStatusVM";
import {LatestNewsRawDataContext, RetryContext} from "./commons/contexts";

export const LatestNews: React.FC = () => {
    const ENDPOINT = "http://localhost:3000/lastNews";
    const {latestNews, statuses, retry} = useApiRequestor(ENDPOINT);

    useEffect(() => {
        retry()
    }, [])

    return (
        <LatestNewsRawDataContext value={latestNews}>
            <RetryContext value={retry}>
                <RequestStatusVM statuses={statuses}/>
            </RetryContext>
        </LatestNewsRawDataContext>
    )
}
