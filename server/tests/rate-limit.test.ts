import request from "supertest";
import { afterAll, beforeAll , describe ,expect , it} from "vitest";
import { app } from "../src/app";

// Limiter digər test fayllarında söndürülüb; burada qəsdən açıram.
// Vitest hər fayl üçün ayrıca mühit yaradır, ona görə sayğac digər testlərə keçmir.
beforeAll(() => { process.env.RATE_LIMIT_TEST = "1" });
afterAll(() => { delete process.env.RATE_LIMIT_TEST; });

describe("rate limit (bonus)", () => {
    it("blocks the 21st login attempt from the same IP with 429" , async () => {
        const  credentials = { email: "nobody@test.com" , password: "whatever123"};

        // İlk 20 cəhd limitə düşmür. İstifadəçi mövcud deyil, ona görə 401 gəlir.
        for (let i = 0; i < 20; i++) {
            const res = await request(app).post("/auth/login").send(credentials);
            expect(res.status).toBe(401);
        };

        const blocked = await request(app).post("/auth/login").send(credentials);

        expect(blocked.status).toBe(429);
        expect(blocked.body.error.code).toBe("TOO_MANY_REQUESTS");
    });
});