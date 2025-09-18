// app/api/companies/count/route.js
import clientPromise from "../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db("Workbook");
  const companies = db.collection("companies");

  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name");
  const location = searchParams.get("location");
  const skill = searchParams.get("skill");

  const filter = {};
  if (name) filter.name = new RegExp(`^${name}$`, "i");
  if (location) filter.location = new RegExp(`^${location}$`, "i");
  if (skill) filter["hiringCriteria.skills"] = { $regex: skill, $options: "i" };

  const total = await companies.countDocuments(filter);

  return NextResponse.json({ total });
}
