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
    
}