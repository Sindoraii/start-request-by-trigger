import {useContext} from "react";
import {RetryContext} from "../../../../../../commons/contexts";

export const TechnicalErrorView= () => {
    const retryHandler = useContext(RetryContext);

    return(
        <article>
            <h2>Technical error!</h2>
            <button onClick={retryHandler}>
                Try again
            </button>
        </article>
    )
}
