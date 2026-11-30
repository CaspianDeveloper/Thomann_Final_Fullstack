import thommanInstance from "../api/axiosInstance";

/* Köhnə JSON API-nin statik məzmunu: flags, slider, countries və s. */
export type LegacyItem = Record<string, string | number | boolean | null>;

async function request<T>(endpoint: string): Promise<T | undefined> {
    try {
        const res = await thommanInstance.get<T>(`/${endpoint}`);
        return res.data
    } catch (error) {
        error instanceof Error ? error.message : "An error occurred during the fetch operation."
    };
    return undefined;
};

const getFlagsThomman = () => request<LegacyItem[]>("flags");
const getSLiderThomman = () => request<LegacyItem[]>("slider");
const getOwnSliderThomman = () => request<LegacyItem[]>("ownWordSlider");
const getNewsCardsThommann = () => request<LegacyItem[]>("news_letter");
const getCountriesThomman = () => request<LegacyItem[]>("countries"); 


export {
    getFlagsThomman,
    getSLiderThomman,
    getOwnSliderThomman,
    getNewsCardsThommann,
    getCountriesThomman
};