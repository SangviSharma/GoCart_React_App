import React, { useState } from "react";
import axios from "axios";
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import styles from "./style.module.css";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const [requestResponse, setRequestResponse] = useState({
    message: "",
    className: "",
  });

  const initialValues = {
    email: "",
    password: "",
  };

  const onSubmit = (values) => {
    axios
      .post("http://localhost:5000/api/auth/login", values)
      .then((response) => {

        setRequestResponse({
          message: "Login successful!",
          className: "alert alert-success",
        });

        localStorage.setItem("token", response.data.data.token);

        navigate("/");
      })
      .catch(() => {
        setRequestResponse({
          message: "Login failed. Please check your credentials.",
          className: "alert alert-danger",
        });
      });
  };

  const validateSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className={styles.wrapper}>
      <div className={`card p-4 shadow ${styles.cardWrapper}`}>

        {requestResponse.message && (
          <div className={requestResponse.className} role="alert">
            {requestResponse.message}
          </div>
        )}

        <h3 className="text-center mb-4">Login</h3>

        <Formik
          initialValues={initialValues}
          validationSchema={validateSchema}
          onSubmit={onSubmit}
          validateOnMount
        >
          {(formik) => (
            <Form>

              <div className="mb-3">
                <label>Email</label>
                <Field
                  type="email"
                  name="email"
                  className={
                    formik.touched.email && formik.errors.email
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                />

                <ErrorMessage name="email">
                  {(msg) => <span className="text-danger">{msg}</span>}
                </ErrorMessage>
              </div>

              <div className="mb-3">
                <label>Password</label>
                <Field
                  type="password"
                  name="password"
                  className={
                    formik.touched.password && formik.errors.password
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                />

                <ErrorMessage name="password">
                  {(msg) => <span className="text-danger">{msg}</span>}
                </ErrorMessage>
              </div>

              <button
                type="submit"
                disabled={!formik.isValid}
                className="btn w-100 mb-3"
                style={{ backgroundColor: "#1d5176", color: "white" }}
              >
                Login
              </button>

            </Form>
          )}
        </Formik>

        <p className="text-center">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;