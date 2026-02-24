export interface Job {
    id: number;
    name: string;
    contents: string;
    publication_date: string;
    locations: Array<{ name: string }>;
    company: {
        name: string;
        id: number;
    };
    levels: Array<{ name: string }>;
    categories: Array<{ name: string }>;
    refs: {
        landing_page: string;
    };
}

export interface JobResponse {
    page: number;
    page_count: number;
    results: Job[];
}

export interface FavoriteOffer {
    id?: number;
    userId: number;
    offerId: number;
    name: string;
    company: string;
    location: string;
    refs: {
        landing_page: string;
    };
}


export interface JobSearchParams {
    keywords: string;
    location: string;
    page?: number;
    resultsPerPage?: number;
}

export function isJob(value: unknown): value is Job {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in (value as object) &&
        'name' in (value as object) &&
        'company' in (value as object) &&
        'locations' in (value as object)
    );
}


