import React, {useContext} from "react";
import type {ErrorViewPropsType} from "./types";
import {RetryContext} from "../../../../commons/contexts";

export const ErrorView: React.FC<ErrorViewPropsType> = (props) => {
    const {error} = props;
    const retryHandler = useContext(RetryContext)

    return (
        <div>
            <h3>ERROR</h3>
            <p>{error.message}</p>
            {/*todo: fix type*/}
            <button onClick={retryHandler}>
                Try again
            </button>
        </div>
    )
}
