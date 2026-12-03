import {createContext} from "react";
import type {Article} from "../hooks/useApiRequestor/types";

export const RecommendedArticleContext = createContext<Article | null>(null);
