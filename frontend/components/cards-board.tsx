"use client";

import { useCallback, useEffect, useState } from "react";

import CardForm from "@/components/card-form";
import { ExchangeCard, fetchCards } from "@/lib/api";

export default function CardsBoard() {
    const [cards, setCards] = useState<ExchangeCard[]>([]);
    const [loading, setLoading] = useState(true);

    const loadCards = useCallback(async () => {
        try {
            const data = await fetchCards();
            setCards(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCards();
    }, [loadCards]);

    return (
        <section className="space-y-6">
            <CardForm onSuccess={loadCards} />
            <div className="card-panel space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-800">Danh sách Exchange Card</h2>
                    <span className="text-sm text-slate-500">{cards.length} card</span>
                </div>

                {loading ? (
                    <p className="text-slate-500">Đang tải dữ liệu...</p>
                ) : cards.length === 0 ? (
                    <p className="text-slate-500">Chưa có card nào. Hãy tạo card đầu tiên.</p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {cards.map((card) => (
                            <article key={card.id} className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="font-semibold text-slate-800">{card.title}</h3>
                                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                                        {card.exchange_point} pts
                                    </span>
                                </div>
                                <p className="mb-2 text-sm text-slate-600">Owner: {card.owner_name}</p>
                                <p className="line-clamp-3 text-sm leading-6 text-slate-500">{card.description || "Không có mô tả."}</p>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
