import axios, { AxiosError } from 'axios';
import { redirect } from 'next/navigation';
import { toast } from 'sonner';

const axiosInstance = axios.create({
  baseURL: '/api/nest',
  timeout: 30000,
  // withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      // toast.error('Bạn cần đăng nhập đê tiếp tục')
      const path = window.location.pathname;
      const redirect = encodeURIComponent(path + window.location.search);
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = `/auth/signin?redirect=${redirect}`;
    }
    if (error.response?.status === 403 && typeof window !== 'undefined') {
      toast.error('Bạn không có quyền thao tác này');
    }
    if (!error.response && typeof window !== 'undefined') {
      toast.error('Không thể kết nối với máy chủ, vui lòng thử lại sau');
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
