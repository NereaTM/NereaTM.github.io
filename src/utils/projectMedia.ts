export function resolveProjectImage(key: string, images: Record<string, string>): string | undefined {
  for (const extension of ['webp', 'png', 'jpg', 'jpeg']) {
    const entry = Object.entries(images).find(([path]) => path.endsWith(`/${key}.${extension}`));
    if (entry) return entry[1];
  }
}
