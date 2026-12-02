import React from "react";
import type {RequestStatusVMType} from "./types";
import {LoadingView} from "./components/LoadingView";
import {ErrorView} from "./components/ErrorView";
import {FullfilledVM} from "./components/FullfilledVM";

export const RequestStatusVM: React.FC<RequestStatusVMType> = (props) => {
    const {statuses} = props;

    if(statuses.isLoading) {
        return <LoadingView/>
    }

    if(statuses.error) {
        return <ErrorView error={statuses.error}/>
    }

    return <FullfilledVM/>
}
