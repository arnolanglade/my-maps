import axios, { AxiosInstance, AxiosResponse } from 'axios';

type HTTPResponse<T> = AxiosResponse<T>;
type HTTPRequest = AxiosInstance;

export default class HttpClient {
  public http: HTTPRequest;
  constructor() {
    this.http = axios.create({
      baseURL: '/api',
      timeout: 4000,
      withCredentials: true,
    });
  }

  public post(
    path: string = '/',
    payload: object = {}
  ): Promise<HTTPResponse<any>> {
    return this.http.post(path, payload);
  }

  public get(
    path: string = '/',
    payload: object = {}
  ): Promise<HTTPResponse<any>> {
    return this.http.get(path, payload);
  }
}
