import type { AxiosResponse } from "axios";
import { api } from "../api/axiosInstance";
import { getErrorMessage } from "./AuthServices";
import type {
    AdminOrder, ApiProduct, Category, OrderQuery, OrderStatus, Paginated, ProductQuery
} from "../types/api";

async function call<T>(promise: Promise<AxiosResponse<T>>, fallback: string): Promise<T> {
    try {
      const res = await promise;
      return res.data;  
    } catch (error) {
        throw new Error(getErrorMessage(error, fallback))
    };
};

/* Admin formasının servervə göndərdiyi məhsulun gövdəsi */
export interface ProductBody {
    name: string;
    image: string;
    description: string;
    brand: string;
    subcategory: string | null;
    price: number;
    stock: number;
    categoryId: number;
    isActive: boolean;
};


export async function getCategories(): Promise<Category[]> {
    const data = await call<Category[] | { items: Category[] }>(
        api.get("/categories") , "Could not load categories."
    );
    return Array.isArray(data) ? data : data.items ?? [];
};

export const getProducts = (params?: ProductQuery ) =>
     call<Paginated<ApiProduct>>(api.get("/admin/products" , { params }) , "Could not load products.");

export const createProduct = (body: ProductBody) => 
    call<ApiProduct>(api.post("/products" , body) , "Could not create the product.");

export const updateProduct = (id: number , body: ProductBody) =>
     call<ApiProduct>(api.patch(`/products/${id}` , body) , "Could not update the product.");

export const deactiveProduct = (id: number) =>
     call<void>(api.delete(`/products/${id}`) , "Could not delete the product.");

export const getOrders = (params?: OrderQuery & { userId?: number }) =>
     call<Paginated<AdminOrder>>(api.get("/admin/orders" , { params }) , "Could not load orders.");

export const updateOrderStatus = (id: number , status: OrderStatus) => 
        call<AdminOrder>(api.patch(`/admin/orders/${id}/status` , { status }) , "Could not update the status.");