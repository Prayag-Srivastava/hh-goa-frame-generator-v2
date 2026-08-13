import html2canvas from "html2canvas-pro";

export type ExportFormat = "png" | "jpeg" | "jpg";

export async function exportNode(
  el: HTMLElement,
  format: ExportFormat = "png",
  name = "goa-frame",
) {
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 3,
    useCORS: true,
    logging: false,
  });

  const targetWidth = 3000;
  const targetHeight = Math.round(
    targetWidth * (canvas.height / canvas.width)
  );

  const out = document.createElement("canvas");
  out.width = targetWidth;
  out.height = targetHeight;

  const ctx = out.getContext("2d")!;

  const isJpeg = format === "jpeg" || format === "jpg";

  if (isJpeg) {
    ctx.fillStyle = "#0a1810";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  ctx.drawImage(canvas, 0, 0, targetWidth, targetHeight);

  const mimeType = isJpeg ? "image/jpeg" : "image/png";
  const ext = isJpeg ? "jpg" : "png";

  const a = document.createElement("a");
  a.href = out.toDataURL(mimeType, 0.95);
  a.download = `${name}.${ext}`;
  a.click();
}

export async function copyNodeToClipboard(el: HTMLElement): Promise<boolean> {
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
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
    logging: false,
  });
  return canvas.toDataURL("image/png");
}

export async function getNodeFile(
  el: HTMLElement,
  filename = "goa-frame.png"
): Promise<File | null> {
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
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
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 3,
    useCORS: true,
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