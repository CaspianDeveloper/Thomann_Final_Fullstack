import type { AxiosResponse } from "axios"; 
import { api } from "../api/axiosInstance";
import { getErrorMessage } from "./AuthServices";
import type { Cart, Order, OrderQuery, Paginated, WishlistItem } from "../types/api";

async function call<T>(promise: Promise<AxiosResponse<T>>, fallback: string): Promise<T> {
    try {   
        const res = await promise;
        return res.data;
    } catch (error) {
        throw new Error(getErrorMessage(error, fallback));
    };
};

export const cancelOrder = (id: number) => 
    call<Order>(api.post(`/orders/${id}/cancel`) , "Could not cancel the order.");  

export const getCart = () =>
     call<Cart>(api.get("/cart") , "Could not load the cart.");

export const addCartItem = (productId: number, quantity = 1) => 
    call<Cart>(api.post("/cart/items" , { productId, quantity }), "Could not add the cart.");

export const updateCartItem = (productId: number, quantity: number) => 
    call<Cart>(api.patch(`/cart/items/${productId}` , { quantity }), "Could not update the cart.");

export const removeCartItem = (productId: number) => 
    call<void>(api.delete(`/cart/items/${productId}`) , "Could not remove the item.");

export const getWishlist = async (): Promise<WishlistItem[]> => {
    const data = await call<{ items: WishlistItem[] }>(api.get("/wishlist") , "Could not load the wishlist.");
    return data.items;
};

export const addWishlistItem = async (productId: number): Promise<WishlistItem[]> => {
    const data = await call<{ items: WishlistItem[] }>(api.post("/wishlist" , { productId }) , "Could not add to wishlist.");
    return data.items;
};

export const removeWishlistItem = async (productId: number) => 
        call<void>(api.delete(`/wishlist/${productId}`) , "Could not remove the item.");

export const createOrder = () => 
    call<Order>(api.post("/orders" , {}) , "Checkout failed.");

export const getOrders = (params?: OrderQuery) =>
     call<Paginated<Order>>(api.get("/orders" , { params }), "Could not load orders.");  