import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const filePath = path.join(dataDir, 'news.json');

export async function GET() {
  try {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    if (!fs.existsSync(filePath)) return NextResponse.json([]);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return NextResponse.json(JSON.parse(fileContent));
  } catch (e) {
    return NextResponse.json([]);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, tag, description, date, time, location, password } = body;

    if (password !== "LeonAdmin2026") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

    const currentEntries = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : [];
    
    const newEntry = {
      id: Date.now(),
      title,
      tag,
      description,
      tourDate: date || "",
      tourTime: time || "",
      tourLocation: location || "",
      createdAt: new Date().toLocaleDateString('es-ES')
    };

    currentEntries.unshift(newEntry);
    fs.writeFileSync(filePath, JSON.stringify(currentEntries, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}