"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, ImageOff, Plane } from "lucide-react";

type Props = {
    model: string | null;
    manufacturer: string | null;
    typecode: string | null;
};

type AircraftImageData = {
    imageUrl: string;
    sourceUrl: string;
    title: string;
    license: string | null;
};

export default function AircraftImage({
    model,
    manufacturer,
    typecode,
}: Props) {
    const [image, setImage] = useState<AircraftImageData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchImage() {
            setLoading(true);
            setImage(null);

            const params = new URLSearchParams();

            if (model) params.set("model", model)
            if (manufacturer) params.set("manufacturer", manufacturer);
            if (typecode) params.set("typecode", typecode);

            if (!model && !typecode) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                     `/api/aircraft-image?${params.toString()}`,
                     { signal: controller.signal },
                );

                if (!response.ok) {
                    setImage(null);
                    return;
                }

                const data = (await response.json()) as AircraftImageData;

                setImage(data);
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Could not load aircraft image:", error);
                }
            }  finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        
        fetchImage();

        return () => controller.abort();
    }, [model, manufacturer, typecode]);

    return (
        <section
            aria-labelledby="aircraft-image-heading"
        >
            
        </section>
    )
}