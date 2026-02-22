"use client";

// WhatsApp number — replace with real number before deploying
const WA_NUMBER = "919205643220"; // format: country code + number, no +
const WA_MESSAGE = encodeURIComponent("Hi! I'd like to place an order from Food Truck 🍔");

export default function WhatsAppButton() {
    return (
        <a
            href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order via WhatsApp"
            className="fixed right-4 z-50 flex items-center justify-center rounded-full shadow-lg"
            style={{
                width: 52,
                height: 52,
                bottom: "calc(env(safe-area-inset-bottom, 0px) + 148px)",
                background: "#25D366",
                boxShadow: "0 4px 24px rgba(37,211,102,0.35)",
            }}
        >
            {/* Pulse ring — pure CSS */}
            <span
                className="absolute inset-0 rounded-full animate-ping"
                style={{
                    background: "rgba(37,211,102,0.35)",
                    animationDuration: "2s",
                }}
            />
            {/* WhatsApp icon SVG */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                width="26"
                height="26"
                fill="white"
                className="relative z-10"
            >
                <path d="M16.003 3C9.374 3 4 8.373 4 15.003c0 2.18.584 4.213 1.6 5.965L4 29l8.236-1.57A11.94 11.94 0 0016.003 28C22.63 28 28 22.627 28 16.003 28 9.374 22.63 3 16.003 3zm0 21.818a9.866 9.866 0 01-5.132-1.437l-.368-.22-3.815.727.754-3.706-.24-.38A9.848 9.848 0 016.18 15c0-5.422 4.401-9.818 9.823-9.818 5.424 0 9.825 4.396 9.825 9.818 0 5.424-4.401 9.818-9.825 9.818zm5.391-7.353c-.297-.148-1.754-.865-2.027-.964-.272-.099-.47-.148-.668.148-.198.296-.769.963-.942 1.161-.173.198-.347.223-.644.074-.297-.148-1.254-.462-2.39-1.474-.882-.787-1.478-1.759-1.652-2.056-.173-.296-.018-.456.13-.604.133-.133.297-.347.445-.52.148-.174.198-.297.297-.496.099-.198.05-.372-.025-.52-.075-.148-.668-1.612-.915-2.207-.241-.58-.486-.501-.668-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.48 0 1.463 1.065 2.878 1.213 3.076.148.198 2.097 3.203 5.082 4.49.71.307 1.264.49 1.696.627.712.226 1.36.194 1.873.118.571-.085 1.754-.718 2.002-1.41.248-.693.248-1.288.173-1.41-.074-.123-.272-.198-.57-.347z" />
            </svg>
        </a>
    );
}
