import { Routes, Route, Outlet } from "react-router-dom";
import { useContext } from "react";

import Client from "./Client";
import PeopleProvider from "./PeopleContext";
import Peoples from "./peopls";
import Layout from "./layout";
import PersonInfo from "./information";
import CallCenterContext from "./callcenterContexts";
import Consent from "./consent";
import Assistant from "./Assistant";
import CallCenterTable from "./callcentertable";
import CallCenter from "./callcenter";
import PhotoGraph from "./photographer";
import Login from "./login";
import Sign from "./sign";
import Dashboard from "./dashboard";
import ProtectedRoute, { UserProvider, UserContext } from "./protectedRoute";
import AuthUser from "./authUser";
import ProtectedLogin from "./protectedLogin";
import Receptions from "./Receptions";
import PersonalAsistant from "./personal_Asistant";
import Loading from "./Loading";
import GlobalAxios from "./axios";


const MainRoutes = () => {

    return (
        <AuthUser>
            <PeopleProvider>
                <CallCenterContext>
                    <Layout>
                        <Outlet />
                    </Layout>
                </CallCenterContext>
            </PeopleProvider>
        </AuthUser>
    );

};


const App = () => {

    return (
        <>
            <Loading />
            <GlobalAxios />

            <ProtectedLogin>

                <UserProvider>

                    <Routes>

                        <Route path="/login" element={<Login />} />

                        <Route path="/sign" element={<Sign />} />

                        <Route element={<MainRoutes />}>

                            <Route
                                path="/"
                                element={
                                    <ProtectedRoute allowedroles={["CEO", "marketing"]}>
                                        <Dashboard />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/Client"
                                element={<Client />}
                            />

                            <Route
                                path="/peoples"
                                element={<Peoples />}
                            />

                            <Route
                                path="/consent"
                                element={
                                    <ProtectedRoute allowedroles={["Consent"]}>
                                        <Consent />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/Receptions"
                                element={
                                    <ProtectedRoute allowedroles={["reception"]}>
                                        <Receptions />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/Assistant"
                                element={
                                    <ProtectedRoute allowedroles={["Assistant_Manager"]}>
                                        <Assistant />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/photographer"
                                element={
                                    <ProtectedRoute allowedroles={["photographer"]}>
                                        <PhotoGraph />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/callcenter"
                                element={
                                    <ProtectedRoute allowedroles={["callcenter"]}>
                                        <CallCenter />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/callcentertable"
                                element={
                                    <ProtectedRoute allowedroles={["callcenter"]}>
                                        <CallCenterTable />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/assistant/:name"
                                element={<AssistantUserRoute />}
                            />

                            <Route
                                path="/peoples/:id"
                                element={<PersonInfo />}
                            />

                        </Route>

                    </Routes>

                </UserProvider>

            </ProtectedLogin>

        </>
    );

};


const AssistantUserRoute = () => {

    const user = useContext(UserContext);

    if (!user) return null;

    return user.role === "Assistant" ||
        user.role === "CEO" ||
        user.role === "marketing"
        ? <PersonalAsistant />
        : <h1>شما اجازه دسترسی ندارید</h1>;

};


export default App;
