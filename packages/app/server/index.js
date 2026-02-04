import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import { generateLayout, layoutToHtml, layoutToVueSfc, loadRuntimeConfig } from "@imagetovue/shared";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const upload = multer({ storage: multer.memoryStorage() });

const app = express();

app.use(express.json());

app.post("/api/generate", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Image file is required." });
    }

    const targetFormat = req.body?.format || "vue";
    const imageBase64 = req.file.buffer.toString("base64");
    const config = loadRuntimeConfig();

    const layout = await generateLayout({
      provider: config.provider,
      config,
      imageBase64,
      targetFormat
    });

    const code =
      targetFormat === "html" ? layoutToHtml(layout) : layoutToVueSfc(layout);

    return res.json({ layout, code });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message || "Unexpected error." });
  }
});

const clientDist = path.resolve(__dirname, "../web/dist");
app.use(express.static(clientDist));
app.get("*", (_req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on :${port}`);
});
