// src/app/api/inspect/route.ts
import { NextRequest } from "next/server";
import { writeFile, mkdtemp } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export const runtime = "nodejs"; // 👈 necesario para usar fs y child_process

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("logfile") as File;

    if (!file) {
      return new Response(JSON.stringify({ error: "No file uploaded" }), {
        status: 400,
      });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Crear archivo temporal
    const tempDir = await mkdtemp(join(tmpdir(), "inspect-"));
    const filePath = join(tempDir, file.name || "logs.json");
    await writeFile(filePath, buffer);

    // Ejecutar script de Python
    const pythonPath = "python3"; // o 'python' en Windows
    const scriptPath = join(process.cwd(), "backend", "inspector_main.py");
    const { stdout, stderr } = await execAsync(
      `${pythonPath} "${scriptPath}" "${filePath}"`,
    );

    if (stderr) {
      console.error("Python error:", stderr);
      return new Response(JSON.stringify({ error: "Analysis failed" }), {
        status: 500,
      });
    }

    return new Response(stdout, {
      headers: { "Content-Type": "application/json" },
    });
  } catch (e: any) {
    console.error(e);
    return new Response(
      JSON.stringify({ error: e.message || "Unknown error" }),
      { status: 500 },
    );
  }
}
