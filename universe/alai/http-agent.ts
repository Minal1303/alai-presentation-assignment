import type { AxiosRequestConfig } from "axios";
// import { logger } from "../logger";
import axios from "axios";
import { logger } from "../logger";

export type RawDocument<T = unknown> = Record<string, T>;

const Request = async <T>(
    method: 'POST' | 'GET' | 'PUT' | 'DELETE',
    path: string,
    options?: AxiosRequestConfig
) => {
    let config = {
        method: method.toLowerCase(),
        url: options?.baseURL ? `${options?.baseURL}${path}` : `${agent.Endpoint}${path}`,
        headers: {
            ...(options?.headers ?? {}),
            Authorization: `Bearer ${agent.authorization}`
        },
        data: options?.data
    };
    try {
        const response = await axios({
            method: config.method,
            url: config.url,
            headers: config.headers,
            data: config.data
        })
        const authHeader = response.data.access_token;
        if (typeof authHeader === 'string') {
            agent.authorization = authHeader;
        }

        return {
            status: response.status,
            headers: response.headers,
            data: response.data as T
        };
    } catch (error) {
        logger.instance.error(error);
        throw error;
    }
};

const Post = async <ResponseBody, RequestBody = RawDocument>(
    path: string,
    data: RequestBody,
    options?: AxiosRequestConfig
) =>
    Request<ResponseBody>('POST', path, {
        ...options,
        data
    });

const Get = async <T>(path: string, options?: AxiosRequestConfig) =>
    Request<T>('GET', path, options);

const Put = async <ResponseBody, RequestBody = RawDocument>(
    path: string,
    data: RequestBody,
    options?: AxiosRequestConfig
) =>
    Request<ResponseBody>('PUT', path, {
        ...options,
        data
    });

const Remove = async <T>(path: string, options?: AxiosRequestConfig) =>
    Request<T>('DELETE', path, options);

export const agent = {
    authorization: '',
    Endpoint: "https://alai-standalone-backend.getalai.com",
    Post,
    Get,
    Put,
    Remove
};
