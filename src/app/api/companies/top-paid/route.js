// app/api/companies/top-paid/route.js
import clientPromise from "../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db("Workbook");
  const companies = db.collection("companies");

  const { searchParams } = new URL(req.url);
  let limit = parseInt(searchParams.get("limit")) || 5;
  if (limit > 50) limit = 50;

  const result = await companies
    .find({})
    .sort({ "salaryBand.base": -1 })
    .limit(limit)
    .toArray();

  return NextResponse.json(result);
}
