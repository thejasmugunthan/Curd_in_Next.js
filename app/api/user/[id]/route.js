import pool from "@/lib/db";
import { NextResponse } from "next/server";

// INSERT
export async function POST(req) {
  const { field_name, link } = await req.json();

  await pool.query(
    "CALL sp_insert_link(?, ?)",
    [field_name, link]
  );

  return NextResponse.json({ message: "Inserted" });
}

// READ ALL
export async function GET() {
  const [rows] = await pool.query("SELECT * FROM links");
  return NextResponse.json(rows);
}
