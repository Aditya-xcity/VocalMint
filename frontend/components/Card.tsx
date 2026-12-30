// Pehle define karenge ki card ko kya data chahiye

type CardProps = {
    title: string;
    description: string;
};

// Props se hum ek hi component mein alag data dikha sakte hai

export default function Card({ title, description }: CardProps)
{
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5">

            {/* Title har card ka alag ho sakta hai */}

            <h3 className="text-xl font-bold text-gray-900">
                {title}
            </h3>

            {/* Description props se aa raha hai */}

            <p className="mt-2 text-gray-600">
                {description}
            </p>

        </div>
    );
}