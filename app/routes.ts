import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("api/auth/*", "routes/api/auth.ts"),
  route("login", "routes/auth/login.tsx"),
  route("check-your-mail", "routes/auth/check-your-mail.tsx"),
] satisfies RouteConfig;
