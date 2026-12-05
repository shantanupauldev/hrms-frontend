import { createStart } from "@tanstack/react-start";
import { createCsrfMiddleware } from "@tanstack/react-start";
import { authMiddleware } from "./middleware/auth";

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, authMiddleware],
}));