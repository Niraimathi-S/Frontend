import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import type { FormikHelpers } from 'formik'
import axios from 'axios'
import hero from '../assets/hero.jpg'

type Values = {
  email: string
  password: string
}
export default function Login() {
  const [apiError, setApiError] = useState<string>('')
  const initialValues: Values = { email: '', password: '' }
  const navigate = useNavigate();



  const handleLogin = async (
    values: Values,
    { setSubmitting, setFieldValue }: FormikHelpers<Values>
  ): Promise<void> => {
    try {
      setApiError('');
      const response = await axios.post('https://dummyjson.com/auth/login', {
        username: 'emilys',      // deafult login credentials
        password: 'emilyspass',
      })
      const token = response.data.accessToken
      localStorage.setItem('token', token)
      console.log('Login successful. Token stored.')
      navigate('/dashboard')
    } catch (error: unknown) {
      setApiError('Incorrect username or password.')
      setFieldValue('password', '')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-5xl w-full bg-white shadow-lg rounded-lg overflow-hidden flex">
        <div className="hidden md:flex md:w-1/2 bg-linear-gradient from-blue-300 to-indigo-900 items-center justify-center p-8">
          <div className="w-full">
            <img src={hero} alt="ecommerce hero" className="w-full h-auto object-contain rounded-2xl" />
          </div>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-semibold mb-4">Sign In to Shoppy.com</h2>
          <p className="text-sm text-gray-500 mb-6">Welcome back! <br /> Please enter your details.</p>

          {apiError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md flex justify-between items-center">
              <span className="text-sm text-red-700">{apiError}</span>
              <button
                type="button"
                onClick={() => setApiError('')}
                className="text-red-600 hover:text-red-800 text-xl"
              >
                ✕
              </button>
            </div>
          )}

          <Formik
            initialValues={initialValues}
            validate={(values: Values) => {
              const errors: Partial<Record<keyof Values, string>> = {}
              if (!values.email) {
                errors.email = 'Email Id should not be empty'
              } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
                errors.email = 'Invalid email address'
              }

              if (!values.password) {
                errors.password = 'Password should not be empty'
              } else if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?]).{8,}$/.test(values.password)) {
                errors.password = 'Password must be 8+ chars and include a letter, a number and a special character'
              }

              return errors
            }}
            onSubmit={handleLogin}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-start">Email</label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <ErrorMessage name="email" component="div" className="text-sm text-red-600 mt-1" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 text-start">Password</label>
                  <Field
                    name="password"
                    type="password"
                    placeholder="Your password"
                    disabled={isSubmitting}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <ErrorMessage name="password" component="div" className="text-sm text-red-600 mt-1" />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center rounded-md bg-black text-white px-4 py-2 hover:opacity-95"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  )
}
