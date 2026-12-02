import type {LatestNewsViewPropsType} from "./types";
import {LatestNewCard} from "./components/LatestNewCard";

export const LatestNewsView = (props:LatestNewsViewPropsType) => {
    const {latestNews} = props;

    return (
        latestNews.map((item) => {
            return <LatestNewCard
                title={item.title}
                pubDate={item.pubDate}
                key={item.id}
                leadText={item.leadText}
                id={item.id}
            />
        })
    )
}
