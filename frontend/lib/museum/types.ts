export type Locale = "en" | "ne";

/** A photo ready to render: file variants, intrinsic size and localized alt text. */
export interface GalleryPhotoFile {
  src: string;
  width: number;
  height: number;
}

/** One photo for the museum/gallery: a small thumbnail, and the larger files for the close look. */
export interface GalleryPhoto {
  site: string;
  alt: string;
  /** The 640 px file, with a srcset of the 480 / 640 / 960 px files. */
  thumb: { src: string; srcSet: string; width: number; height: number };
  /** 480 / 640 / 960 / 1280 / 1920 px versions, for the close look. */
  full: GalleryPhotoFile[];
}

export type MuseumData = typeof import("./museum-data.json");
export type MuseumProps = MuseumData["en"];
export type GalleryLabels = MuseumProps["galleryLabels"];
