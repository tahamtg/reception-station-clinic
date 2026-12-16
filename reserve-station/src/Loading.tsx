import setLoading from "./LoadingStore";

const Loading = () => {
    const OnLoading = setLoading((state) => state.loading);

    if (!OnLoading) return null;

    return <div className="spinner"></div>;
};

export default Loading;