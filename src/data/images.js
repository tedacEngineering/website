// Site photography. Files are created by `node scripts/import-assets.mjs ../tedac_files`
// from the client's folder and written to /public/images. To use a different picture, change the
// source mapping inside scripts/import-assets.mjs and run it again.
export const p = (name) => `/images/${name}.jpg`;
export const project = (slug, n) => `/images/projects/${slug}/${n}.jpg`;
