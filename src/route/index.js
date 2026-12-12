import Home from "pages/Home/Home";
import React from "react";
import { Navigate } from "react-router-dom";

export const publicRoutes = [
    { path: '*', element: <Navigate to="/" />, exact: false, name: 'redirect' },
    { path: '/', element: <Home />, exact: false, name: 'home' },
]