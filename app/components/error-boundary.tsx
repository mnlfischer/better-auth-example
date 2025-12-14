import { type ReactElement } from "react";
import {
  isRouteErrorResponse,
  useParams,
  useRouteError,
  type ErrorResponse,
} from "react-router";
import { getErrorMessage } from "~/utils/misc";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "./ui/empty";

type StatusHandler = (info: {
  error: ErrorResponse;
  params: Record<string, string | undefined>;
}) => ReactElement | null;

export function GeneralErrorBoundary({
  defaultStatusHandler = ({ error }) => (
    <div className="mx-auto max-w-2xl lg:max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
      <Empty className="">
        <EmptyHeader>
          <EmptyTitle>
            {error.status} {error.data}
          </EmptyTitle>
          <EmptyDescription>
            We are sorry, something went wrong. Please try again later.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  ),
  statusHandlers,
  unexpectedErrorHandler = (error) => (
    <div className="mx-auto max-w-2xl lg:max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
      <Empty className="">
        <EmptyHeader>
          <EmptyTitle>500 - Unexpected Error</EmptyTitle>
          <EmptyDescription>{getErrorMessage(error)}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  ),
}: {
  defaultStatusHandler?: StatusHandler;
  statusHandlers?: Record<number, StatusHandler>;
  unexpectedErrorHandler?: (error: unknown) => ReactElement | null;
}) {
  const error = useRouteError();
  const params = useParams();
  const isResponse = isRouteErrorResponse(error);

  if (typeof document !== "undefined") {
    console.error(error);
  }

  return (
    <>
      {isResponse
        ? (statusHandlers?.[error.status] ?? defaultStatusHandler)({
            error,
            params,
          })
        : unexpectedErrorHandler(error)}
    </>
  );
}
