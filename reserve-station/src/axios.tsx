import axios from "axios";
import setLoading from "./LoadingStore";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";


declare module "axios" {
    interface AxiosRequestConfig{
        silent?: boolean;
    }
}

const runLoading = setLoading((state) => state.runLoading);

const GlobalAxios = ()=>{
    const request = useRef(0)
    const navigate = useNavigate()
    const navRef = useRef(navigate)

    useEffect(() => {
        navRef.current = navigate;
    }, [navigate])

    useEffect(()=>{
        const finish = ()=>{
            request.current = Math.max(0, request.current - 1)
            runLoading(request.current > 0);
        }

        const interceptorRequest = axios.interceptors.request.use(
            (config) => {
                if (!config.silent) {
                    request.current += 1;
                    runLoading(true);
                }

                return config;
            },
            (error) => Promise.reject(error)
        );

        const responseInterceptor = axios.interceptors.response.use(
            (response) => {
                if (!response.config.silent) {
                    finish()
                }

                return response;
            },
            (error) => {
                if (!error.config?.silent) {
                    finish()
                }

                return Promise.reject(error)
            }
        )

         return () => {
            axios.interceptors.request.eject(interceptorRequest)
            axios.interceptors.response.eject(responseInterceptor)
        }

    }, [runLoading])

    return null;

}

export default GlobalAxios;