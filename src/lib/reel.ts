/**
 * Plays a set of pictures on a canvas, forwards, backwards or under a finger.
 * The files stay compressed in memory. Only the pictures around the current one are unpacked,
 * off the main thread, so a phone never has to unpack one in the middle of a frame.
 */
export class Reel {
  private files: Promise<Blob[]> | undefined;
  private blobs: Blob[] = [];
  private open = new Map<number, ImageBitmap | null>();
  private shown = -1;
  private want = 0;
  constructor(private canvas: HTMLCanvasElement, private urls: string[], private keep: number[] = [], private reach = 9) {}

  /** Fetch every picture once, then unpack the ones near `start`. */
  async load(start = 0): Promise<void> {
    this.files ??= Promise.all(this.urls.map(async (url) => {
      const reply = await fetch(url);
      if (!reply.ok) throw new Error(`Missing picture: ${url}`);
      return reply.blob();
    }));
    try { this.blobs = await this.files; } catch (error) { this.files = undefined; throw error; }
    if (this.shown < 0) this.want = start;
    await Promise.all([...new Set([start, ...this.keep])].map((i) => this.unpack(i)));
    this.around(start, 1);
  }

  private async unpack(i: number): Promise<void> {
    if (i < 0 || i >= this.blobs.length || this.open.has(i)) return;
    this.open.set(i, null);
    const picture = await createImageBitmap(this.blobs[i]);
    if (!this.open.has(i)) return picture.close();
    this.open.set(i, picture);
    if (i === this.want && this.shown !== i) this.paint(i);
  }

  private around(i: number, way: number): void {
    for (const [k, picture] of this.open) {
      if (Math.abs(k - i) > this.reach + 3 && !this.keep.includes(k)) { picture?.close(); this.open.delete(k); }
    }
    for (let k = 0; k <= this.reach; k++) void this.unpack(i + k * way);
    for (let k = 1; k <= 3; k++) void this.unpack(i - k * way);
  }

  private paint(i: number): void {
    const picture = this.open.get(i);
    if (!picture) return;
    const { canvas } = this;
    if (canvas.width !== picture.width || canvas.height !== picture.height) { canvas.width = picture.width; canvas.height = picture.height; }
    canvas.getContext("2d", { alpha: false })?.drawImage(picture, 0, 0);
    this.shown = i;
  }

  /** Show picture `at`. If it isn't unpacked yet, it appears as soon as it is. */
  show(at: number): void {
    const i = Math.max(0, Math.min(this.urls.length - 1, Math.round(at)));
    const way = i < this.want ? -1 : 1;
    if (i === this.want && this.shown === i) return;
    this.want = i;
    this.paint(i);
    this.around(i, way);
  }

  /** Give the memory back when the section is far away. */
  rest(): void {
    for (const [k, picture] of this.open) if (k !== this.want) { picture?.close(); this.open.delete(k); }
  }
}

/** File names for one screen size: d-00.webp, d-01.webp and so on. */
export const frames = (dir: string, size: "d" | "m", count: number): string[] =>
  Array.from({ length: count }, (_, i) => `${dir}/${size}-${String(i).padStart(2, "0")}.webp`);
