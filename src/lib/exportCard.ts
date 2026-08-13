import html2canvas from "html2canvas-pro";

export type ExportFormat = "png" | "jpeg" | "jpg";

export async function exportNode(
  el: HTMLElement,
  format: ExportFormat = "png",
  name = "goa-frame",
) {
  // Ensure all image elements inside container are fully loaded
  const imgs = Array.from(el.querySelectorAll("img"));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) resolve(true);
          else {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(true);
          }
        })
    )
  );

  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 3,
    useCORS: true,
    logging: false,
    allowTaint: true,
  });

  const cardRatio = el.offsetHeight / el.offsetWidth;
  const targetWidth = 2400;
  const targetHeight = Math.round(targetWidth * cardRatio);

  const out = document.createElement("canvas");
  out.width = targetWidth;
  out.height = targetHeight;

  const ctx = out.getContext("2d")!;

  const isJpeg = format === "jpeg" || format === "jpg";

  if (isJpeg) {
    ctx.fillStyle = "#0a1810";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  // Draw strictly within the card's exact aspect ratio
  ctx.drawImage(
    canvas,
    0,
    0,
    canvas.width,
    canvas.height,
    0,
    0,
    targetWidth,
    targetHeight
  );

  const mimeType = isJpeg ? "image/jpeg" : "image/png";
  const ext = isJpeg ? "jpg" : "png";

  const a = document.createElement("a");
  a.href = out.toDataURL(mimeType, 0.95);
  a.download = `${name}.${ext}`;
  a.click();
}

export async function copyNodeToClipboard(el: HTMLElement): Promise<boolean> {
  const imgs = Array.from(el.querySelectorAll("img"));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth !== 0) resolve(true);
          else {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(true);
          }
        })
    )
  );

  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
    allowTaint: true,
    logging: false,
  });

  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return resolve(false);
      try {
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
        resolve(true);
      } catch (err) {
        console.error("Clipboard write error", err);
        resolve(false);
      }
    }, "image/png");
  });
}

export async function getNodeDataUrl(el: HTMLElement): Promise<string> {
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
    allowTaint: true,
    logging: false,
  });
  return canvas.toDataURL("image/png");
}

export async function getNodeFile(
  el: HTMLElement,
  filename = "goa-frame.png"
): Promise<File | null> {
  const imgs = Array.from(el.querySelectorAll("img"));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth !== 0) resolve(true);
          else {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(true);
          }
        })
    )
  );

  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
    allowTaint: true,
    logging: false,
  });
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return resolve(null);
      const file = new File([blob], filename, { type: "image/png" });
      resolve(file);
    }, "image/png");
  });
}

export async function getNodeBlob(
  el: HTMLElement,
): Promise<Blob | null> {
  const imgs = Array.from(el.querySelectorAll("img"));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth !== 0) resolve(true);
          else {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(true);
          }
        })
    )
  );

  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 3,
    useCORS: true,
    allowTaint: true,
    logging: false,
  });

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        resolve(blob);
      },
      "image/png",
      1.0,
    );
  });
}