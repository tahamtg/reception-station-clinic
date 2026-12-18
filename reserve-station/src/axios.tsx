import axios from "axios";
import setLoading from "./LoadingStore";
import { useEffect } from "react";

declare module "axios" {
    interface AxiosRequestConfig {
        silent?: boolean;
    }
}

const GlobalAxios = () => {

    useEffect(() => {

        let requestCount = 0;

        const runLoading = (value: boolean) => {
            setLoading.getState().runLoading(value);
        };

        const requestInterceptor = axios.interceptors.request.use(
            (config) => {

                if (!config.silent) {
                    requestCount++;
                    runLoading(true);
                }

                return config;
            }
        );

        const responseInterceptor = axios.interceptors.response.use(
            (response) => {

                if (!response.config.silent) {
                    requestCount = Math.max(0, requestCount - 1);
                    runLoading(requestCount > 0);
                }

                return response;
            },

            (error) => {

                if (!error.config?.silent) {
                    requestCount = Math.max(0, requestCount - 1);
                    runLoading(requestCount > 0);
                }

                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.request.eject(requestInterceptor);
            axios.interceptors.response.eject(responseInterceptor);
        };

    }, []);

    return null;
};

export default GlobalAxios;
