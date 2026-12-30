import Link from "next/link";

export default function Hero()
{
    return (
        <section className="rounded-2xl bg-lime-100 p-6 text-gray-900">

            <p className="font-semibold text-lime-800">
                Welcome to VocalMint
            </p>

            <h2 className="mt-2 text-3xl font-bold">
                Learn new words every day
            </h2>

            <p className="mt-2 text-gray-600">
                Build your vocabulary in just five minutes a day.
            </p>

            <Link
                href="/learn"
                className="mt-4 inline-block rounded-xl bg-lime-400 px-6 py-3 font-bold"
            >
                Start Learning
            </Link>

        </section>
    );
}