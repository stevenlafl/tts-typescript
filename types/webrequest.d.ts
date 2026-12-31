/**
 * HTTP verb for a custom request.
 * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#custom | WebRequest.custom}
 */
declare type RequestMethod =
  | 'CONNECT'
  | 'DELETE'
  | 'GET'
  | 'HEAD'
  | 'OPTIONS'
  | 'PATCH'
  | 'POST'
  | 'PUT'
  | 'TRACE';

/**
 * Track an HTTP request and read its response in the completion callback.
 * Check both `is_error` and `response_code` before using the body.
 *
 * @see {@link https://api.tabletopsimulator.com/webrequest/instance/ | Web request instance}
 */
interface WebRequest {
  /** Fraction of the download completed, from 0 to 1. */
  readonly download_progress: number;

  /** Failure message. A 4xx or 5xx response can also set this even when `is_error` is false. */
  readonly error: string | undefined;

  /** True if the request failed to complete, for example after a timeout or cancellation. */
  readonly is_error: boolean;

  /**
   * True once the request completes or fails. Requests advance between frames.
   * Use a callback or `Wait.condition` to avoid polling in a loop within one frame.
   */
  readonly is_done: boolean;

  /** HTTP status from the server. Check this for 4xx and 5xx responses. */
  readonly response_code: number;

  /** Response body, if downloaded. A HEAD request has no body. */
  readonly text: string | undefined;

  /** Fraction of the upload completed, from 0 to 1. */
  readonly upload_progress: number;

  /** Original URL, even if the server redirects the request. */
  readonly url: string;

  /**
   * Try to cancel a pending request and release its resources.
   * TTS handles cleanup automatically when a request finishes or fails.
   *
   * @example
   * ```ts
   * const request = WebRequest.get('https://example.com/scores', (result) => {
   *   Wait.stop(timeout);
   *   log(result.error ?? result.response_code);
   * });
   * const timeout = Wait.time(() => request.dispose(), 10);
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/instance/#dispose | WebRequest.dispose}
   */
  dispose(this: void): void;

  /**
   * Read one response header. A missing header returns `undefined`.
   *
   * @example
   * ```ts
   * WebRequest.head('https://example.com/rules', (request) => {
   *   print(request.getResponseHeader('Content-Type') ?? 'Unknown format');
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/instance/#getresponseheader | WebRequest.getResponseHeader}
   */
  getResponseHeader(this: void, name: string): string | undefined;

  /**
   * Read all response headers as a table keyed by header name.
   *
   * @example
   * ```ts
   * WebRequest.head('https://example.com/rules', (request) => {
   *   if (!request.is_error) log(request.getResponseHeaders(), 'Response headers');
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/instance/#getresponseheaders | WebRequest.getResponseHeaders}
   */
  getResponseHeaders(this: void): Record<string, string>;
}

/**
 * Start HTTP requests from the host's computer. Each method returns a request immediately.
 * @see {@link https://api.tabletopsimulator.com/webrequest/manager/ | Web request manager}
 */
interface WebRequestConstructor {
  /**
   * Choose the HTTP method, request body and headers. Set `download` to true to read
   * `request.text` in the callback, which runs on success or failure.
   *
   * @example
   * ```ts
   * const body = JSON.encode({ round: 3, score: 12 });
   * const headers = { 'Content-Type': 'application/json' };
   * WebRequest.custom('https://example.com/games/42', 'PATCH', true, body, headers, (request) => {
   *   log(request.error ?? request.text ?? request.response_code);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#custom | WebRequest.custom}
   */
  custom(
    this: void,
    url: string,
    method: RequestMethod,
    download: boolean,
    data: string,
    headers: Record<string, string>,
    callback_function?: (this: void, request: WebRequest) => void
  ): WebRequest;

  /**
   * Send a DELETE request. Check the HTTP status to see whether the server accepted it.
   *
   * @example
   * ```ts
   * WebRequest.delete('https://example.com/games/42', (request) => {
   *   log(request.error ?? request.response_code, 'Delete game');
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#delete | WebRequest.delete}
   */
  delete(
    this: void,
    url: string,
    callback_function?: (this: void, request: WebRequest) => void
  ): WebRequest;

  /**
   * Fetch a URL with GET. Read the response in the callback, which also runs on failure.
   * A server response such as 404 leaves `is_error` false.
   *
   * @example
   * ```ts
   * WebRequest.get('https://example.com/rules.txt', (request) => {
   *   if (request.is_error || request.response_code !== 200) {
   *     log(request.error ?? request.response_code);
   *     return;
   *   }
   *   if (request.text !== undefined) print(request.text);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#get | WebRequest.get}
   */
  get(
    this: void,
    url: string,
    callback_function?: (this: void, request: WebRequest) => void
  ): WebRequest;

  /**
   * Use HEAD to check the status and headers without downloading the response body.
   *
   * @example
   * ```ts
   * WebRequest.head('https://example.com/rules.pdf', (request) => {
   *   if (request.response_code === 200) print('Rules available.');
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#head | WebRequest.head}
   */
  head(
    this: void,
    url: string,
    callback_function?: (this: void, request: WebRequest) => void
  ): WebRequest;

  /**
   * POST a form as `application/x-www-form-urlencoded`. TTS converts table values
   * to strings before URL encoding, so `true` becomes `"True"`. Pass an encoded
   * string to control the exact spelling. Use `custom` for JSON.
   *
   * @example
   * ```ts
   * const teamScore = { team: 'Red Foxes', score: 12, final: true };
   * WebRequest.post('https://example.com/scores', teamScore, (request) => {
   *   log(request.error ?? request.response_code, 'Submit score');
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#post | WebRequest.post}
   */
  post(
    this: void,
    url: string,
    form: Record<string, string | number | boolean> | string,
    callback_function?: (this: void, request: WebRequest) => void
  ): WebRequest;

  /**
   * PUT the UTF-8 bytes of `data` with content type `application/octet-stream`.
   * Use `custom` if the server requires a different content type.
   *
   * @example
   * ```ts
   * const save = JSON.encode({ round: 4, dealer: 'White' });
   * WebRequest.put('https://example.com/saves/42', save, (request) => {
   *   log(request.error ?? request.response_code, 'Upload save');
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/webrequest/manager/#put | WebRequest.put}
   */
  put(
    this: void,
    url: string,
    data: string,
    callback_function?: (this: void, request: WebRequest) => void
  ): WebRequest;
}

/**
 * Send HTTP requests from the game host's computer. Each callback receives the
 * completed or failed request, including the response status and any downloaded body.
 * @see {@link https://api.tabletopsimulator.com/webrequest/manager/ | Web request manager}
 */
declare var WebRequest: WebRequestConstructor;
