const fs = require("fs");
const path = require("path");
const axios = require("axios");
require("dotenv").config();

const PLACE_ID = "ChIJxU-uWkC5OBQRk4SQIzw0W04";
const OUTPUT_DIR = path.join(__dirname, "..", "public", "hotel-images");
const MAX_PHOTOS = 10;
const MAX_WIDTH = 1600;

async function downloadPhotos() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    console.error(
      "Error: GOOGLE_PLACES_API_KEY is not set. Copy .env.example to .env and add your key."
    );
    process.exit(1);
  }

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  console.log("Fetching place details...");

  const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json`;
  const { data: details } = await axios.get(detailsUrl, {
    params: {
      place_id: PLACE_ID,
      fields: "photos,name",
      key: apiKey,
    },
  });

  if (details.status !== "OK") {
    console.error("Place Details API error:", details.status, details.error_message);
    process.exit(1);
  }

  const photos = details.result.photos || [];
  console.log(`Found ${photos.length} photos for "${details.result.name}"`);

  if (photos.length === 0) {
    console.log("No photos available. The site will use fallback images.");
    return;
  }

  const manifest = [];
  const count = Math.min(photos.length, MAX_PHOTOS);

  for (let i = 0; i < count; i++) {
    const photoRef = photos[i].photo_reference;
    const filename = `photo-${i + 1}.jpg`;
    const filepath = path.join(OUTPUT_DIR, filename);

    const photoUrl = `https://maps.googleapis.com/maps/api/place/photo`;
    console.log(`Downloading ${filename}...`);

    try {
      const response = await axios.get(photoUrl, {
        params: {
          maxwidth: MAX_WIDTH,
          photo_reference: photoRef,
          key: apiKey,
        },
        responseType: "arraybuffer",
        maxRedirects: 5,
      });

      fs.writeFileSync(filepath, response.data);
      manifest.push({
        id: String(i + 1),
        filename,
        path: `/hotel-images/${filename}`,
        width: photos[i].width,
        height: photos[i].height,
        photoReference: photoRef,
      });
      console.log(`  Saved: ${filepath}`);
    } catch (err) {
      console.error(`  Failed to download ${filename}:`, err.message);
    }
  }

  const manifestPath = path.join(OUTPUT_DIR, "manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nDone! Downloaded ${manifest.length} photos.`);
  console.log(`Manifest saved to: ${manifestPath}`);
}

downloadPhotos().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});
