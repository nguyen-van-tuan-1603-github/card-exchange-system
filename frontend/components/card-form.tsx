"use client";

import { useState } from "react";

import { createCard } from "@/lib/api";

type CardFormProps = {
    onSuccess: () => void;
};

export default function CardForm({ onSuccess }: CardFormProps) {
    const [title, setTitle] = useState("");
    const [ownerName, setOwnerName] = useState("");
    const [exchangePoint, setExchangePoint] = useState(0);
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    async function submitForm(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        try {
            await createCard({
                title,
                owner_name: ownerName,
                exchange_point: exchangePoint,
                description,
            });

            setTitle("");
            setOwnerName("");
            setExchangePoint(0);
            setDescription("");
            onSuccess();
        } catch (error) {
            console.error(error);
            alert("Không thể tạo card. Vui lòng thử lại.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={submitForm} className="card-panel space-y-4">
            <h2 className="text-xl font-semibold text-slate-800">Tạo Exchange Card</h2>
            <div className="grid gap-3 sm:grid-cols-2">
                <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Tên card"
                    className="input"
                />
                <input
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Chủ sở hữu"
                    className="input"
                />
            </div>
            <input
                type="number"
                min={0}
                value={exchangePoint}
                onChange={(e) => setExchangePoint(Number(e.target.value))}
                placeholder="Điểm trao đổi"
                className="input"
            />
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mô tả"
                className="input min-h-28"
            />
            <button type="submit" disabled={loading} className="primary-btn w-full sm:w-auto">
                {loading ? "Đang tạo..." : "Tạo card"}
            </button>
        </form>
    );
}
