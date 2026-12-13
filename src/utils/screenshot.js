const SCREENSHOT_WIDTH = 1440;
const SCREENSHOT_HEIGHT = 900;

export const getScreenshotAttrs = (slug, variant, sizes, loadingAttrs = {}) => {
    const basePath = `/assets/images/projects/${slug}-${variant}`;
    return {
        ...loadingAttrs,
        sizes,
        srcset: `${basePath}-720.webp 720w, ${basePath}.webp ${SCREENSHOT_WIDTH}w`,
        src: `${basePath}.webp`,
        width: SCREENSHOT_WIDTH,
        height: SCREENSHOT_HEIGHT,
    };
};
