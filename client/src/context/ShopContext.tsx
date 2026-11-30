/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState , type ReactNode } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import * as shop from "../services/ShopServices";
import type { Cart, Order, WishlistItem } from "../types/api";

interface ShopContextValue {
    cart: Cart;
    wishlist: WishlistItem[];
    cartCount: number;
    wishCount: number;
    isInWishlist: (productId: number) => boolean;
    addToCart: (productId: number, quantity?: number) => Promise<void>;
    setCartQuantity: (productId: number, quantity: number) => Promise<void>;
    removeFromCart: (productId: number) => Promise<void>;
    addToWishlist: (productId: number) => Promise<void>;
    removeFromWishlist: (productId: number) => Promise<void>;
    checkout: () => Promise<Order | null>;
};

const shopData = createContext<ShopContextValue | undefined>(undefined);

export const useShop = (): ShopContextValue => {
    const ctx = useContext(shopData);
    if (!ctx) throw new Error("useShop must be used inside <ShopContext>");
    return ctx;
};

const EMPTY_CART = { items: [], total: 0 };

function errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Something went wrong."
};

function  ShopContext({ children }: { children: ReactNode }) {

    const { userJson } = useAuth();
    const navigate = useNavigate();
    const [cart , setCart] = useState<Cart>(EMPTY_CART);
    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

    // İstifadəçi dəyişəndə (login/logout) səbət və sevimliləri serverdən yenidən yüklə.
    useEffect(() => {
        if (!userJson) {
            setCart(EMPTY_CART);
            setWishlist([]);
            return;
        };
        shop.getCart().then(setCart).catch((e: unknown) => toast.error(errorMessage(e)));
        shop.getWishlist().then(setWishlist).catch((e: unknown) => toast.error(errorMessage(e)));
    }, [userJson?.id]); // eslint-disable-line react-hooks/exhaustive-deps  
    
    function requireLogin(): boolean {
        if (userJson) return true;
        toast.error("Please sign in first.");
        navigate("/register/sign-in");
        return false;
    };

    async function run<T>(action: () => Promise<T>, successMessage?: string): Promise<T | null> {
        try {
            const result = await action();
            if (successMessage) toast.success(successMessage);
            return result;
        } catch (error) {
            toast.error(errorMessage(error));
            return null;
        };
    };

    async function addToCart(productId: number, quantity = 1): Promise<void> {
        if (!requireLogin()) return;
        const data = await run(() => shop.addCartItem(productId, quantity) , "Added to basket!");
        if (data) setCart(data);
    };

    async function setCartQuantity(productId: number, quantity: number): Promise<void> {
        if (quantity < 1) return;
        const data = await run(() => shop.updateCartItem(productId, quantity));
        if (data) setCart(data);
    };

    async function  removeFromCart(productId: number): Promise<void> {
        const ok = await run(async () => {
            await shop.removeCartItem(productId);
            return true;
        }, "Product deleted!");
        if (ok) setCart(await shop.getCart());
    };

    async function addToWishlist(productId: number): Promise<void> {
        if (!requireLogin()) return;
        const items = await run(() => shop.addWishlistItem(productId) , "Added to wislist!");
        if (items) setWishlist(items);
    };

    async function removeFromWishlist(productId: number): Promise<void> {
        const ok = await run(async () => {
            await shop.removeWishlistItem(productId);
            return true;
        }, "Wishlist item deleted!");
        if (ok) setWishlist((list) => list.filter((i) => i.productId !== productId));
    };  

    async function checkout(): Promise<Order | null> {
        const order = await run(() => shop.createOrder());
        if (order) setCart(EMPTY_CART);
        return order;
    };

    const value: ShopContextValue = {
        cart,
        wishlist,
        cartCount: cart.items.reduce((sum , i) => sum + i.quantity, 0),
        wishCount: wishlist.length,
        isInWishlist: (productId) => wishlist.some((i) => i.productId === productId),
        addToCart,
        setCartQuantity,
        removeFromCart,
        addToWishlist,
        removeFromWishlist,
        checkout
    };

    return <shopData.Provider value={value}>{children}</shopData.Provider>
};

export default ShopContext;
