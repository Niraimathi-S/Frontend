import { Navigate, Outlet } from 'react-router-dom';
import React from 'react';

export default function ProtectedRoute(): React.ReactElement {
    const token: string = localStorage.getItem('token') || '';
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}
