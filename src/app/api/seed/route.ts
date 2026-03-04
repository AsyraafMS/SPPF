import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET() {
    try {
        const existingAdmin = await prisma.user.findUnique({
            where: { username: "admin" },
        });

        if (existingAdmin) {
            return NextResponse.json({ message: "Admin user already exists" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        const user = await prisma.user.create({
            data: {
                username: "admin",
                password: hashedPassword,
                role: "ADMIN",
            },
        });

        return NextResponse.json({ message: "Admin user created successfully", user: { id: user.id, username: user.username } }, { status: 201 });
    } catch (error) {
        console.error("Seed error:", error);
        return NextResponse.json({ error: "Failed to seed admin user" }, { status: 500 });
    }
}
