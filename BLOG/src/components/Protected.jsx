import {
    Navigate,
    Outlet
} from 'react-router-dom';

const isAuthenticated = () => {
    console.log('Checking authentication status', localStorage.getItem('authToken'));
    console.log(Boolean(localStorage.getItem('authToken')))
    return Boolean(localStorage.getItem('authToken'));
};

export const ProtectedRoute = () => {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />; // Render child routes
};