// Backend DTO - larına uyğun tiplər

export type Role = "USER" | "ADMIN";

export interface User {
    id: number;
    email: string;
    role: Role;
    firstName: string;
    lastName: string;
    company?: string | null;
    streetNum: string;
    postalCode: string;
    town: string;
    country: string;
};


export interface AuthResponse {
    user: User;
    token: string;
};

export interface SignUpForm {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    streetNum: string;
    postalCode: string | number;
    town: string;
    country: string;
    company?: string;
};


export interface Category {
    id: number;
    name: string;
    slug: string;
    imageUrl: string | null;
    productCount?: number;
};

export type Specs = Record<string , string | number | boolean>;

/* Serverin qaytardığı məhsul */
export interface ApiProduct {
    id: number;
    name: string;
    description: string;
    brand: string;
    subcategory: string | null;
    price: number;
    currency: string;
    stock: number;
    rating: number;
    reviewsCount: number;
    image: string;
    images: string[];
    brandImg: string | null;
    specs: Specs;
    isActive: boolean;
    categoryId: number;
    category?: { id: number; name: string; slug: string; };
    availability: string;
}

/* Komponentlərin gözlədiyi köhnə format  */
export interface LegacyProduct {
    id: number;
    name: string;
    category: string;
    head_categ: string;
    cat_img: string;
    subcategory: string | null;
    brand: string;
    brand_img: string | null;
    price: number;
    currency: string;
    currency_symbl: string;
    description: string;
    characterics: Specs;
    availability: string;
    rating: number;
    reviews_count: number;
    image: string;
    stock: number;
    thumb_img_1: string;
    thumb_img_2: string;
    thumb_img_3: string;
    thumb_img_4: string;
    thumb_img_5: string;
    thumb_img_6: string;
};  

export interface Paginated<T> {
    items: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type ProductSort = 
 | "newest" 
 | "price_asc"
 | "price_desc"
 | "name_asc"
 | "rating_desc";

export interface ProductQuery {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    brand?: string; 
    minPrice?: number;
    maxPrice?: number;
    sort?: ProductSort;
};

export interface CartItem {
    productId: number;
    name: string;
    brand: string;
    image: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
    stock: number;
    isActive: boolean;
};

export interface Cart {
    items: CartItem[];
    total: number;
};

export interface WishlistItem {
    productId: number;
    name: string;
    brand: string;
    image: string;
    price: number;
    isActive: boolean;
};

export type OrderStatus = 
| "PENDING" 
| "PAID" 
| "SHIPPED" 
| "DELIVERED" 
| "CANCELED";


export interface ShippingAddress {
    streetNum: string;
    postalCode: string;
    town: string;
    country: string;
};

export interface OrderLine {
    productId: number;
    productName: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
};

export interface Order {
    id: number;
    status: OrderStatus;
    total: number;
    shippingAddress: ShippingAddress | null;
    createdAt: string;
    items: OrderLine[];
};

export interface AdminOrder extends Order {
    user: { id: number; email: string; firstName: string; lastName: string; };
};

export interface OrderQuery {
    page?: number;
    limit?: number;
    status?: OrderStatus;
    sort?: "newest" | "oldest" | "total_asc" | "total_desc";
};

/* Serverin vahid xəta formatı */
export interface ApiErrorBody {
    error: {
        code: string;
        message: string;
        details?: { path?: (string | number)[]; message: string; }[];
    };
};


