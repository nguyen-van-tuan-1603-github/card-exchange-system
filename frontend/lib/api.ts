const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export type ExchangeCard = {
    id: number;
    title: string;
    owner_name: string;
    exchange_point: number;
    description: string;
    created_at: string;
};

export async function fetchCards(): Promise<ExchangeCard[]> {
    const response = await fetch(`${API_BASE_URL}/api/v1/cards`, { cache: "no-store" });

    if (!response.ok) {
        throw new Error("Unable to fetch cards from API");
    }

    return response.json();
}

export async function createCard(payload: Omit<ExchangeCard, "id" | "created_at">) {
    const response = await fetch(`${API_BASE_URL}/api/v1/cards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error("Unable to create card");
    }

    return response.json();
}
