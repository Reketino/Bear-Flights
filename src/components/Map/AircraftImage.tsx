"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, ImageOff, Plane } from "lucide-react";

type Props = {
    model: string | null;
    manufacturer: string | null;
    typecode: string | null;
};