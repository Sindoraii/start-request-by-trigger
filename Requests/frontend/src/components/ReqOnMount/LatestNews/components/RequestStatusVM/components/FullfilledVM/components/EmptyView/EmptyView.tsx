import React, {useContext} from "react";
import {RetryContext} from "../../../../../../commons/contexts";

export const EmptyView:React.FC = () => {
    const retryHandler = useContext(RetryContext);

    return (
        <div>
            <h3>News is not found</h3>
            {/*todo:fix type*/}
            <button onClick={retryHandler}>
                Try again
            </button>
        </div>
    )
}
