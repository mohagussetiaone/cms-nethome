import "./App.css";
import { lazy, Suspense } from "react";
// import { authLoader } from "./hooks/auth/loader";
// import { ProtectedRoute } from "./components/protected-route";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
// import PageError from "./views/not-found/PageError";

// Layout
const Home = lazy(() => import("@/pages/dashboard"));
const Content = lazy(() => import("@/pages/content"));

const SignIn = lazy(() => import("./pages/auth/sign-in"));
const SignUp = lazy(() => import("./pages/auth/sign-up"));
const ResetPassword = lazy(() => import("./pages/auth/forgot-password"));
const NotFound = lazy(() => import("./pages/errors/not-found-error"));
// const ErrorPage = lazy(() => import("./pages/auth/Register").then((module) => ({ default: module.ErrorPage })));

import { createBrowserRouter } from "react-router";
// import PageLoader from "./layouts/PageLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    // element: <ProtectedRoute />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          {
            path: "/",
            // loader: authLoader,
            element: (
              <Suspense fallback={<h1>Loading</h1>}>
                <Home />
              </Suspense>
            ),
          },
          {
            path: "/content",
            // loader: authLoader,
            element: (
              <Suspense fallback={<h1>Loading</h1>}>
                <Content />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
  // {
  //   path: "/error",
  //   element: <PageError />,
  // },
  {
    path: "/sign-in",
    // loader: authLoader,
    element: (
      <Suspense fallback={<h1>Loading</h1>}>
        <SignIn />
      </Suspense>
    ),
  },
  {
    path: "/sign-up",
    element: (
      <Suspense fallback={<h1>Loading</h1>}>
        <SignUp />
      </Suspense>
    ),
  },
  // {
  //   path: "/signup/error",
  //   element: (
  //     <Suspense fallback={<PageLoader />}>
  //       <ErrorPage />
  //     </Suspense>
  //   ),
  // },
  {
    path: "/forgot-password",
    element: (
      <Suspense fallback={<h1>Loading</h1>}>
        <ResetPassword />
      </Suspense>
    ),
  },
  // {
  //   path: "/reset-password",
  //   element: (
  //     <Suspense fallback={<PageLoader />}>
  //       <PasswordReset />
  //     </Suspense>
  //   ),
  // },
]);
