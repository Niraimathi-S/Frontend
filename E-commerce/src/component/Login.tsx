import client from "../api/client";
import { Field, Form, Formik, type FormikHelpers } from "formik";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { setDetails } from "../store/userDetailSlice";
import { useState } from "react";


type LoginValues = {
    username: string;
    password: string;
};

export const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loginError, setLoginError] = useState('');

    const handleSubmit = async (value: LoginValues, { setSubmitting } : FormikHelpers<LoginValues>) => {
        setLoginError('');
        try {
            const response = await authenticate(value);
            if (response?.status === 200 && response?.data?.accessToken) {
                dispatch(
                    setDetails({
                        username: response.data.username,
                        token: response.data.accessToken,
                        email: response.data.email,
                        id: response.data.id,
                    })
                );
                localStorage.setItem('authToken', response.data.accessToken);
                toast('Login success');
                navigate('/posts', { replace: true });
            } else {
                setLoginError('Invalid username or password.');
            }
        } catch (err) {
            console.error('Login failed:', err);
            setLoginError('Login failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    async function authenticate(value: LoginValues) {
        let { username, password } = value;
        const url = '/auth/login';
        const headers = {
            'Content-Type': 'application/json',
            'Skip-Auth': 'true',
        };
        let response = null;
        try {
            response = await client.post(
                url,
                { username: username, password: password },
                { headers }
            );
        } catch (error: any) {
            // return the axios error response if available so caller can show message
            if (error?.response) {
                return error.response;
            }
            console.log('Error during authentication:', error);
        }
        return response ?? null;
    }

    const validate = (values: { username: string, password: string }) => {
        const errors: { username?: string, password?: string } = {};
        const username = values.username?.trim() || '';
        const password = values.password || '';

        if (!username) {
            errors.username = 'Username is required.';
        } else if (username.length < 4) {
            errors.username = 'Username must be at least 4 characters.';
        }

        if (!password) {
            errors.password = 'Password is required.';
        } else {
            if (password.length < 8) {
                errors.password = 'Password must be at least 8 characters.';
            }
            // require at least one number and one special character
            const numberRegex = /[0-9]/;
            const specialRegex = /[!@#$%^&*(),.?"':{}|<>\[\]\\/`~;_+=-]/;
            if (!numberRegex.test(password)) {
                errors.password = (errors.password ? errors.password + ' ' : '') + 'Include at least one number.';
            }
            if (!specialRegex.test(password)) {
                errors.password = (errors.password ? errors.password + ' ' : '') + 'Include at least one special character.';
            }
        }

        return errors;
    };
    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                    <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>
                    <Formik initialValues={{ username: '', password: '' }} validate={validate} onSubmit={handleSubmit}>
                        {({ errors, touched, isSubmitting }) => (
                            <Form>
                                <div className="mb-4">
                                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                                        Username
                                    </label>
                                    <Field
                                        id="username"
                                        name="username"
                                        placeholder="Username"
                                        type="text"
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 px-3 ${errors.username && touched.username ? 'border-red-500' : ''
                                            }`}
                                    />
                                    {errors.username && touched.username && <div className="text-sm text-red-600 mt-1">{errors.username}</div>}
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                        Password
                                    </label>
                                    <Field
                                        id="password"
                                        name="password"
                                        placeholder="Password"
                                        type="password"
                                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 px-3 ${errors.password && touched.password ? 'border-red-500' : ''
                                            }`}
                                    />
                                    {errors.password && touched.password && <div className="text-sm text-red-600 mt-1">{errors.password}</div>}
                                </div>

                                {loginError && <div className="text-sm text-red-700 mb-3">{loginError}</div>}

                                <div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {isSubmitting ? 'Logging in...' : 'Login'}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
            
        </>
    )
}