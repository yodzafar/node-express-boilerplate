import express from 'express';
import zod from 'zod';

export class HttpResponse<Body> {
  constructor(
    public status: number,
    public body: Body,
  ) {}
}

export class Endpoint<_RequestParams> {
  constructor(
    public readonly method: Method,
    public readonly path: string,
  ) {}
}

type Method = 'get' | 'post' | 'put' | 'delete';

type ObjectWithKnownKeys<K extends string, T> = T extends {}
  ? Record<K, T>
  : Record<never, never>;

type Context<RequestParams, RequestBody, RequestQuery> = ObjectWithKnownKeys<
  'params',
  RequestParams
> &
  ObjectWithKnownKeys<'body', RequestBody> &
  ObjectWithKnownKeys<'query', RequestQuery>;

type Process<RequestParams, RequestBody, ResponseBody, RequestQuery> = (
  context: Context<RequestParams, RequestBody, RequestQuery>,
) => Promise<HttpResponse<ResponseBody>>;

export type CreateHandlerOptions<
  RequestParams,
  RequestBody,
  ResponseBody,
  RequestQuery = {},
> = {
  bodySchema?: zod.ZodSchema<RequestBody>;
  querySchema?: zod.ZodSchema<RequestQuery>;
  process: Process<RequestParams, RequestBody, ResponseBody, RequestQuery>;
};

type Route<RequestParams, RequestBody, ResponseBody, RequestQuery> = {
  endpoint: Endpoint<RequestParams>;
  bodySchema?: zod.ZodSchema<RequestBody>;
  querySchema?: zod.ZodSchema<RequestQuery>;
  process: Process<RequestParams, RequestBody, ResponseBody, RequestQuery>;
};

export type Fetcher<R> =
  R extends Route<
    infer RequestParams,
    infer RequestBody,
    infer ResponseBody,
    infer RequestQuery
  >
    ? (
        context: Context<RequestParams, RequestBody, RequestQuery>,
      ) => Promise<HttpResponse<ResponseBody>>
    : never;

const createHandler = <RequestParams, RequestBody, ResponseBody, RequestQuery>({
  bodySchema,
  querySchema,
  process,
}: CreateHandlerOptions<
  RequestParams,
  RequestBody,
  ResponseBody,
  RequestQuery
>): express.RequestHandler<RequestParams, ResponseBody, RequestBody> => {
  return async (request, response) => {
    const { status, body } = await process({
      params: request.params,
      body: bodySchema
        ? bodySchema.parse(request.body)
        : (undefined as RequestBody),
      query: querySchema
        ? querySchema.parse(request.query as Record<string, string>)
        : ({} as RequestQuery),
    } as unknown as Context<RequestParams, RequestBody, RequestQuery>);
    response.status(status).json(body);
  };
};

export const createRoute = <
  RequestParams,
  RequestBody,
  ResponseBody,
  RequestQuery,
>(
  route: Route<RequestParams, RequestBody, ResponseBody, RequestQuery>,
) => route;

export const registerRoute = <
  RequestParams,
  RequestBody,
  ResponseBody,
  RequestQuery,
>(
  router: express.Router,
  route: Route<RequestParams, RequestBody, ResponseBody, RequestQuery>,
) => {
  router[route.endpoint.method](
    route.endpoint.path,
    createHandler({
      bodySchema: route.bodySchema,
      querySchema: route.querySchema,
      process: route.process,
    }),
  );
};
