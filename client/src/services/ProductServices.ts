import { api } from "../api/axiosInstance";
import { getErrorMessage } from "./AuthServices";
import type {
    ApiProduct,
    Category,
    LegacyProduct,
    Paginated,
    ProductQuery
} from "../types/api";

// Köhnə datada olan qısa başlıq (head_categ) yeni bazada saxlanılmır, Header üçün burada qalır.
const HEAD_LABELS: Record<string, string> = {
    "Guitars and Basses": "Guit/Bass",
    "Drums and Percussion": "Drums",
    "Studio and Recording Equipment": "Studio",
    "Effect and Signal Processors": "Effect/Signal",
    "Acoustic Guitar Amps": "Amplifiers",
    "Traditional Instruments": "Traditional",
    "Sheet Music": "Sheet",
    "Cables and Connectors": "Cables",
    "Broadcast & Video": "Video",
    "Home Audio": "Audio",
    "Cases, Racks and Bags": "Accessories",
    "DJ Equipment": "DJ",
    "PA Equipment": "PA"
};

const CURRENCY_SYMBOLS: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£"
};

// Yeni API məhsulunu komponentlərin gözlədiyi köhnə formata çevirlməsi.
export function mapProduct(
    p: ApiProduct,
    catImages: Record<string, string | null> = {} 
): LegacyProduct {
    const categoryName = p.category?.name ?? "";
    const images = p.images ?? [];
    const thumb = (i: number) => images[i] ?? p.image;



    return {
        id: p.id,
        name: p.name,
        category: categoryName,
        head_categ: HEAD_LABELS[categoryName] ?? categoryName,
        cat_img: catImages[categoryName] ?? "",
        subcategory: p.subcategory,
        brand: p.brand,
        brand_img: p.brandImg,
        price: p.price,
        currency: p.currency,
        currency_symbl: CURRENCY_SYMBOLS[p.currency] ?? "$",
        description: p.description,
        characterics: p.specs ?? {},
        availability: p.availability,
        rating: p.rating,
        reviews_count: p.reviewsCount,
        image: p.image,
        stock: p.stock,
        thumb_img_1: thumb(0),
        thumb_img_2: thumb(1),
        thumb_img_3: thumb(2),
        thumb_img_4: thumb(3),
        thumb_img_5: thumb(4),
        thumb_img_6: thumb(5),
    };
};

export async function getCategoryList(): Promise<Category[]> {
    const { data } = await api.get<Category[] | { items: Category[] }>("/categories");
    return Array.isArray(data) ? data : (data.items ?? []); 
};

async function getCategoryImages(): Promise<Record<string, string | null>> {
    try {
        const list = await getCategoryList();
        return Object.fromEntries(list.map((c) => [c.name, c.imageUrl]));
    } catch {
        return {};
    }
};


// Server səhifələmə ilə işləyir (max limit 50), buna görə bütün səhifələr toplanır.
export async function getAllProducts(): Promise<LegacyProduct[]> {
    const catImages = await getCategoryImages();
    const all: ApiProduct[] = [];
    let page = 1;
    let totalPages = 1;

    do {
        const  { data } = await api.get<Paginated<ApiProduct>>("/products" , {
             params: { page, limit: 50 }
        });
        all.push(...data.items);
        totalPages = data.totalPages;
        page += 1;
    } while (page <= totalPages);

    return all.map((p) => mapProduct(p, catImages));
};

// Serverdən bir səhifə məhsul (səhifələmə + axtarış + kateqoriya filtri)
export async function getProductsPage(
    query: ProductQuery = {}
): Promise<Paginated<LegacyProduct>> {
    const { page = 1, limit = 12, search, category, brand, minPrice, maxPrice, sort } = query;
    
    try {
        const { data } = await api.get<Paginated<ApiProduct>>("/products" , {
            params: { page, limit, search, category, brand, minPrice, maxPrice, sort  }
        });

        return {
            items: data.items.map((p) => mapProduct(p)),
            page: data.page,
            limit: data.limit,
            total: data.total,
            totalPages: data.totalPages
        };
    } catch (error) {
        throw new Error(getErrorMessage(error, "Could not load products."));
    }
};
