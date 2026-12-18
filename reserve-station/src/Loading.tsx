import setLoading from "./LoadingStore";
import './Loading.css'

const Loading = () => {

    const loading = setLoading((state) => state.loading);

    if (!loading) return null;

    return <div className="spinner"></div>;
};

export default Loading;