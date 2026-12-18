import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Problem from "@/models/Problem";

export async function GET() {
    await connectDB();
    const problems = await Problem.find().sort({ createdAt: -1 });
    return NextResponse.json(problems);
}

export async function POST(req: Request) {
    await connectDB();
    const body = await req.json();
    const newProblem = await Problem.create(body);
    return NextResponse.json(newProblem, { status: 201 });
}

export async function DELETE(req: Request) {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

    await Problem.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
}