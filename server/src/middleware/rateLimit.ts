import rateLimit from "express-rate-limit";

// Hər IP üçün 15 dəqiqədə 20 login/register cəhdi
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    // Testlər yüzlərlə sorğu göndərir, ona görə limiter söndürülür;
    // yalnız rate-limit testi onu qəsdən açır.
    skip: () => process.env.NODE_ENV === "test" &&  process.env.RATE_LIMIT_TEST !== "1", 
    handler: (_req, res) => {
        res.status(429).json({
            error: { code: "TOO_MANY_REQUESTS", message: "Too many attemps, please try again later" },
        });
    },
});