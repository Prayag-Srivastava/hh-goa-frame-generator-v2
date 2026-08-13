export default function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).send("Missing card id");
  }

  const supabaseUrl =
    process.env.VITE_SUPABASE_URL;

  if (!supabaseUrl) {
    return res
      .status(500)
      .send("Missing VITE_SUPABASE_URL");
  }

  const imageUrl =
    `${supabaseUrl}/storage/v1/object/public/HHGoa/cards/${encodeURIComponent(id)}.png`;

  const siteUrl =
    "https://hh-goa-frame-generator-v2-omega.vercel.app";

  const cardUrl =
    `${siteUrl}/card/${encodeURIComponent(id)}`;

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />

  <title>Hacker House Goa 2026</title>

  <meta
    name="description"
    content="Official Hacker House Goa 2026 builder identity pass."
  />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="Hacker House Goa 2026" />
  <meta
    property="og:description"
    content="Official Hacker House Goa 2026 builder identity pass."
  />

  <meta
    property="og:image"
    content="${imageUrl}"
  />

  <meta
    property="og:image:width"
    content="1200"
  />

  <meta
    property="og:image:height"
    content="1600"
  />

  <meta
    property="og:url"
    content="${cardUrl}"
  />

  <meta
    name="twitter:card"
    content="summary_large_image"
  />

  <meta
    name="twitter:title"
    content="Hacker House Goa 2026"
  />

  <meta
    name="twitter:description"
    content="Official Hacker House Goa 2026 builder identity pass."
  />

  <meta
    name="twitter:image"
    content="${imageUrl}"
  />

  <meta
    http-equiv="refresh"
    content="0;url=${cardUrl}"
  />
</head>

<body>
  <p>Opening your Hacker House Goa card...</p>

  <script>
    window.location.replace(
      ${JSON.stringify(cardUrl)}
    );
  </script>
</body>
</html>
`;

  res.setHeader(
    "Content-Type",
    "text/html; charset=utf-8"
  );

  res.setHeader(
    "Cache-Control",
    "public, max-age=300"
  );

  return res.status(200).send(html);
}