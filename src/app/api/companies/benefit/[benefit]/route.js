// app/api/companies/benefit/[benefit]/route.js
import clientPromise from "../../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("Workbook");
  const companies = db.collection("companies");

  const benefit = params.benefit;
  const result = await companies
    .find({ benefits: { $regex: benefit, $options: "i" } })
    .toArray();

  return NextResponse.json(result);
}
