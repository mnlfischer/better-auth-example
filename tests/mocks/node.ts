import { setupServer } from "msw/node";
import { handlers as resendHandlers } from "./resend";

export const server = setupServer(...resendHandlers);
