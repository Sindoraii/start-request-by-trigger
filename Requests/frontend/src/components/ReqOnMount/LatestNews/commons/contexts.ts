import {createContext} from "react";
import type {LatestNewsType} from "../hooks/useApiRequestor/types";

export const RetryContext = createContext<(() => void) | null>(null);
export const LatestNewsRawDataContext = createContext<LatestNewsType[] | []>([]);