import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import type { FormikHelpers, FormikProps } from 'formik'
import axios from 'axios'
import hero from '../assets/hero.jpg'

type Country = 'US' | 'IN' | 'CA'

const statesByCountry: Record<Country, string[]> = {
  US: ['California', 'New York', 'Texas', 'Florida'],
  IN: ['Karnataka', 'Maharashtra', 'Tamil Nadu', 'Delhi'],
  CA: ['Ontario', 'Quebec', 'British Columbia', 'Alberta'],
}

const states = {
  US: "UNITED STATES",
  IN: "INDIA",
  CA: "CANADA"  
}

type Values = {
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
  country: '' | Country
  state: string
}

const initialValues: Values = {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    country: '',
    state: '',
  }

export default function Signup() {
  const [apiError, setApiError] = useState<string>('');
  const navigate = useNavigate();
  
  // API call logic
  const handleSignup = async (
    values: Values,
    { setSubmitting, setFieldValue }: FormikHelpers<Values>
  ) => {
    setApiError('');
    try {
      const response = await axios.post('https://dummyjson.com/users/add', {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        username: values.username,
        password: values.password,
        address: {
          state: values.state,
          country: states[values.country as Country] || values.country,
        }
      });
      if (response.status === 201) {
        navigate('/login');
      }
    } catch (error: any) {
      setApiError(error?.response?.data?.message || 'Signup failed. Please try again.');
      setFieldValue('password', '');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-5xl w-full bg-white shadow-lg rounded-lg overflow-hidden flex">
        {/* Left image */}
        <div className="hidden md:flex md:w-1/2 bg-linear-gradient from-blue-300 to-indigo-900 items-center justify-center p-8">
          <div className="w-full">
            <img src={hero} alt="ecommerce hero" className="w-full h-auto object-contain border border-white rounded-2xl" />
          </div>
        </div>

        {/* Form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-semibold mb-4">Sign Up for Shoppy.com</h2>
          <Formik<Values>
            initialValues={initialValues}
            validate={(values: Values) => {
              const errors: Partial<Record<keyof Values, string>> = {}
              if (!values.firstName) {
                errors.firstName = 'First name is required'
              }
              if (!values.lastName) {
                errors.lastName = 'Last name is required'
              }
              if (!values.username) {
                errors.username = 'Username is required'
              }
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
              if (!values.country) {
                errors.country = 'Choose Country'
              }
              if (values.country && !values.state) {
                errors.state = 'Choose State'
              }
              return errors
            }}
            onSubmit={handleSignup}
          >
            {({ values, setFieldValue, isSubmitting }: FormikProps<Values>) => {
              const states = useMemo(() => (values.country ? statesByCountry[values.country as Country] : []), [values.country])
              return (
                <Form className="space-y-4">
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
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-start">Username</label>
                    <Field
                      name="username"
                      type="text"
                      placeholder="Choose a username"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                    />
                    <ErrorMessage name="username" component="div" className="text-sm text-red-600 mt-1" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 text-start">First Name</label>
                      <Field
                        name="firstName"
                        type="text"
                        placeholder="First name"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                      />
                      <ErrorMessage name="firstName" component="div" className="text-sm text-red-600 mt-1" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 text-start">Last Name</label>
                      <Field
                        name="lastName"
                        type="text"
                        placeholder="Last name"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                      />
                      <ErrorMessage name="lastName" component="div" className="text-sm text-red-600 mt-1" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-start">Email</label>
                    <Field
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                    />
                    <ErrorMessage name="email" component="div" className="text-sm text-red-600 mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-start">Password</label>
                    <Field
                      name="password"
                      type="password"
                      placeholder="Choose a strong password"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                    />
                    <ErrorMessage name="password" component="div" className="text-sm text-red-600 mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-start">Country</label>
                    <Field
                      as="select"
                      name="country"
                      className="mt-1 block w-full rounded-md border-gray-300 p-2"
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                        setFieldValue('country', e.target.value)
                        setFieldValue('state', '')
                      }}
                    >
                      <option value="">Choose a country</option>
                      <option value="IN">India</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                    </Field>
                    <ErrorMessage name='country' component="div" className="text-sm text-red-600 mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 text-start">State</label>
                    <Field
                      as="select"
                      name="state"
                      disabled={!values.country}
                      className="mt-1 block w-full rounded-md border-gray-300 p-2 disabled:opacity-50"
                    >
                      <option value="">Choose a state</option>
                      {states.map((s: string) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage name="state" component="div" className="block text-sm text-red-600 mt-1" />
                  </div>
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center rounded-md bg-black text-white px-4 py-2 hover:opacity-95"
                    >
                      {isSubmitting ? 'Creating...' : 'Create account'}
                    </button>
                  </div>
                  <div className="mt-3 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-indigo-600 hover:underline">
                      Sign in →
                    </Link>
                  </div>
                </Form>
              )
            }}
          </Formik>
        </div>
      </div>
    </div>
  )
}
