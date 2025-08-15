import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const machine = await prisma.machine.findUnique({
    where: { id: Number(params.id) },
  });
  return NextResponse.json(machine);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const data = await req.json();
  const updated = await prisma.machine.update({
    where: { id: Number(params.id) },
    data,
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, context: { params: { id: string } }) {
  const { params } = context;
  const id = Number(params.id);

  await prisma.machine.delete({
    where: { id },
  });

  return NextResponse.json({ message: "Deleted successfully" });
}