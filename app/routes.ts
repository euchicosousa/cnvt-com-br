import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("ferramentas", "./routes/ferramentas.tsx"),
  route("pct", "./routes/pct.tsx"),
  route("justificar", "./routes/justificar.tsx"),
  route("privacidade", "./routes/privacidade.tsx"),
] satisfies RouteConfig;
