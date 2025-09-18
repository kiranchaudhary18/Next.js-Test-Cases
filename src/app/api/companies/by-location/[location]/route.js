// app/api/companies/by-location/[location]/route.js
import clientPromise from "../../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("Workbook");
  const companies = db.collection("companies");

  const location = params.location;
  const result = await companies
    .find({ location: { $regex: location, $options: "i" } })
    .toArray();

  return NextResponse.json(result);
}
