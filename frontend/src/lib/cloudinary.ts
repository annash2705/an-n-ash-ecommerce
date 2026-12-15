/**
 * Cloudinary image transformation presets matched to UI container sizes
 * to minimize bandwidth usage while keeping automatic format/quality (f_auto,q_auto).
 */
export type CloudinaryImagePreset = "thumb" | "card" | "detail";

const PRESET_TRANSFORMS: Record<CloudinaryImagePreset, string> = {
    thumb: "f_auto,q_auto,w_250,c_limit",
    card: "f_auto,q_auto,h_450,c_limit",
    detail: "f_auto,q_auto,w_900,c_limit",
};

/**
 * Transforms a Cloudinary image URL to use automatic format/quality conversion
 * (f_auto,q_auto) and container-appropriate resizing to save bandwidth.
 */
export function getOptimizedImageUrl(
    url: string,
    preset: CloudinaryImagePreset = "detail"
): string {
    if (!url) return url;

    const transform = PRESET_TRANSFORMS[preset];
    const uploadMarker = "/image/upload/";
    const markerIndex = url.indexOf(uploadMarker);

    if (markerIndex === -1 || !url.includes("res.cloudinary.com")) {
        return url;
    }

    const prefix = url.slice(0, markerIndex + uploadMarker.length);
    const rest = url.slice(markerIndex + uploadMarker.length);

    if (!rest) return url;

    const firstSlash = rest.indexOf("/");
    const firstSegment = firstSlash === -1 ? rest : rest.slice(0, firstSlash);
    const remainingPath = firstSlash === -1 ? "" : rest.slice(firstSlash + 1);

    // Replace an existing f_auto transformation segment cleanly (e.g., from cart/DB)
    if (firstSegment.includes("f_auto") && remainingPath) {
        return `${prefix}${transform}/${remainingPath}`;
    }

    return `${prefix}${transform}/${rest}`;
}
