import { Outlet, useLoaderData } from "react-router-dom";
import { Suspense, lazy } from "react";

import FallbackUI from "./FallbackUI";

const Analytics = lazy(() => import("./Analytics"));

export default function Layout() {
  const user = useLoaderData();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "3fr 1fr",
        gap: "2rem",
        padding: "2rem",
      }}
    >
      <main>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <img
            src={user.image}
            alt={user.firstName}
            width={70}
            height={70}
           
          />

          <div>
            <h2>
              {user.firstName} {user.lastName}
            </h2>

            <p>{user.email}</p>
          </div>
        </div>

        <Outlet />
      </main>

      <div>
        <Suspense fallback={<FallbackUI />}>
          <Analytics />
        </Suspense>
      </div>
    </div>
  );
}