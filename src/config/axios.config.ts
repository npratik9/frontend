import axios from "axios";
import { AppConfig } from "./config";

const axiosInstance = axios.create({
  baseURL: AppConfig.apiUrl,
  timeout: 60000,
  timeoutErrorMessage: "Server timed out...",
  responseType: "json",
  headers: {
    "Content-Type": "application/json"
  }
})

// axios request
  // 
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token') ?? null
  if(token) {
    config.headers['Authorization'] = "Bearer "+token;
  }
  return config
})

// axios response 
axiosInstance.interceptors.response.use(
  (response) => {
    return response?.data
  },
  (exception) => {
    const errorReponse = { ...exception?.response?.data , statusCode: exception.status}
    throw errorReponse
  }
)


// eslint-disable-next-line
export const postRequest =async (url: string, data: any, config={file: true}) => {
  // eslint-disable-next-line
  let headers: any = {}
  if(config.file) {
    headers['Content-Type'] ='multipart/form-data'
  }
  return await axiosInstance.post(url, data, {
    headers
  })
}

// eslint-disable-next-line
export const updateRequest =async (url: string, data: any, config={file: true}) => {
  // eslint-disable-next-line
  let headers: any = {}
  if(config.file) {
    headers['Content-Type'] ='multipart/form-data'
  }

  return await axiosInstance.put(url, data, {
    headers
  })
}

export const getRequest =async (url: string, config={params: {}}) => {
  return await axiosInstance.get(url,{
    params: {...config.params}
  })
}


export const deleteRequest = async(url: string, config={params: {}}) => {
  return await axiosInstance.delete(url, {
    params: {...config.params}
  })
}


export default axiosInstance