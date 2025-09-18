// app/api/companies/headcount-range/route.js
import clientPromise from "../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db("Workbook");
  const companies = db.collection("companies");

  const { searchParams } = new URL(req.url);
  const min = parseInt(searchParams.get("min")) || 0;
  const max = searchParams.get("max") ? parseInt(searchParams.get("max")) : null;

  if (isNaN(min) || (max && isNaN(max))) {
    return NextResponse.json(
      { error: "Invalid min/max value" },
      { status: 400 }
    );
  }

  const filter = { headcount: { $gte: min } };
  if (max) filter.headcount.$lte = max;

  const result = await companies.find(filter).toArray();
  return NextResponse.json(result);
}
