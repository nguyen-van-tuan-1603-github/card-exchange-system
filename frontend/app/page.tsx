import CardsBoard from "@/components/cards-board";

export default function HomePage() {
    return (
        <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-10 sm:px-8">
            <section className="mb-8 rounded-3xl border border-white/30 bg-white/70 p-8 shadow-2xl shadow-cyan-100 backdrop-blur-md">
                <p className="badge">System Exchange Card</p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                    Next.js + FastAPI + PostgreSQL
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    Cấu trúc project hiện đại, tách lớp rõ ràng, API chuẩn REST và kết nối SQLAlchemy với PostgreSQL.
                </p>
            </section>

            <CardsBoard />
        </main>
    );
}
