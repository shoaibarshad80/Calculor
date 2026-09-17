import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";

async function main() {
  const zai = await ZAI.create();
  const prompt =
    "Soft airy abstract website hero background, very light mint white base with gentle emerald green and teal gradient wash, subtle floating translucent geometric shapes, faint calculator grid pattern and soft math symbols like percent and plus signs barely visible, smooth clean modern fintech style, extremely light and bright, lots of empty space, no text, minimal, high quality";
  const response = await zai.images.generations.create({
    prompt,
    size: "1408x704",
  });
  const b64 = response.data?.[0]?.base64;
  if (!b64) throw new Error("No image data returned");
  fs.writeFileSync("/home/z/my-project/public/hero-bg.jpg", Buffer.from(b64, "base64"));
  console.log("saved /home/z/my-project/public/hero-bg.jpg");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
