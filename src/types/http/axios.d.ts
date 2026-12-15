import "axios";

// §12.4: a request replayed after a refresh carries `retried`, so it is replayed at most once.
declare module "axios" {
  interface AxiosRequestConfig {
    retried?: boolean;
  }
}
