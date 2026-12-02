export type RequestStatusVMType = {
    statuses: {
        isLoading: boolean,
        error: Error | null;
    };
}
