import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt, mode, quality, resolution, duration, fps } = body;
    const apiKey = process.env.LTX_API_KEY;

    const resolutionMap: Record<string, string> = {
      "1080p": "1920x1080", "1440p": "2560x1440", "4K": "3840x2160",
    };

    const payload = {
      prompt,
      model: quality === "pro" ? "ltx-2-pro" : "ltx-2-fast",
      duration: duration || 6,
      resolution: resolutionMap[resolution] || "1920x1080",
      fps: fps || 25,
      generate_audio: true
    };

    const response = await fetch(`https://api.ltx.video/v1/${mode === "image-to-video" ? "image-to-video" : "text-to-video"}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorDetail = await response.text();
      return NextResponse.json({ error: "LTX-2 rejected request", detail: errorDetail }, { status: response.status });
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const fileName = `vid-${Date.now()}.mp4`;
    const outputDir = path.join(process.cwd(), "public", "outputs");

    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, fileName), buffer);

    return NextResponse.json({ success: true, videoUrl: `/outputs/${fileName}` });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}