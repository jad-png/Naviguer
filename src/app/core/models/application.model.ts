export interface Application {
    id?: string;
    userId: string | number;
    offerId: string | number;
    apiSource: string;
    title: string;
    company: string;
    location: string;
    url: string;
    status: 'pending' | 'accepted' | 'rejected';
    notes: string;
    dateAdded: string;
}
