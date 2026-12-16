
import { create } from "zustand";

interface LoadingType{
    loading: boolean;
    runLoading: (value: boolean)=> void;
}

const setLoading = create<LoadingType>((set)=>({
    loading: false,
    runLoading: (value: boolean)=> set({
        loading: value
    })
}))

export default setLoading;