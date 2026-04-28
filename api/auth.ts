import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

// Dummy in-memory user store (replace with actual DB)
let users: { email: string; password: string }[] = [];

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  // Check if user already exists
  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Save user (in real app, save to DB)
  users.push({ email, password: hashedPassword });

  return NextResponse.json({ message: "User registered successfully" });
}
