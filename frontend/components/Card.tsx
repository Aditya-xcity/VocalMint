import Image from "next/image";
import Link from "next/link";

// Card ko kaunsa data chahiye, wo define kar rahe hai

type CardProps = {
    title: string;
    description: string;
    image?: string;
    action?: {
        label: string;
        href: string;
    };
};

// ? ka matlab hai ki prop optional hai

export default function Card({
    title,
    description,
    image,
    action
}: CardProps)
{
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5">

            {/* Image sirf tab dikhegi jab image prop diya ho */}

            {image && (
                <Image
                    src={image}
                    alt={title}
                    width={400}
                    height={200}
                    className="mb-4 rounded-xl"
                />
            )}

            <h3 className="text-xl font-bold text-gray-900">
                {title}
            </h3>

            <p className="mt-2 text-gray-600">
                {description}
            </p>

            {/* Action diya hai toh navigation button dikhega */}

            {action && (
                <Link
                    href={action.href}
                    className="mt-4 inline-block rounded-lg bg-lime-400 px-4 py-2 text-black"
                >
                    {action.label}
                </Link>
            )}

        </div>
    );
}