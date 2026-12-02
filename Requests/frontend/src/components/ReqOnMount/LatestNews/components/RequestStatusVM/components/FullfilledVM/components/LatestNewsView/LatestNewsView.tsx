import React from "react";
import type {LatestNewsViewPropsType} from "./types";
import {LatestNewCard} from "./components/LatestNewCard";

export const LatestNewsView: React.FC<LatestNewsViewPropsType> = (props) => {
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
