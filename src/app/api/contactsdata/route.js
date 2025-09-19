import db from "@/app/library/database";
import { NextResponse } from "next/server";

// GET /api/contacts
export async function GET() {
  try {
    const rows = db.prepare("SELECT * FROM contacts").all();
    return NextResponse.json({ contacts: rows }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 });
  }
}

// POST /api/contacts
export async function POST(request) {
  try {
    const { name, phonenumber, country } = await request.json();
    const stmt = db.prepare("INSERT INTO contacts (name, phonenumber, country) VALUES (?, ?, ?)");
    const result = stmt.run(name, phonenumber, country);

    return NextResponse.json(
      { message: "Contact added successfully", id: result.lastInsertRowid },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to add contact" }, { status: 500 });
  }
}

// DELETE /api/contacts
export async function DELETE(request) {
  try {
    const { id } = await request.json();
    const stmt = db.prepare("DELETE FROM contacts WHERE id=?");
    stmt.run(id);

    return NextResponse.json({ message: "Contact deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete contact" }, { status: 500 });
  }
}

// PUT /api/contacts


export async function PUT(request) {
  try {
    const { id, name, phonenumber, country } = await request.json();

    if (!id) {
      return NextResponse.json({ error: "Contact id is required" }, { status: 400 });
    }

    // Prepare parts of SET clause and values array dynamically
    const fieldsToUpdate = [];
    const values = [];

    if (name !== undefined && name !== '') {
      fieldsToUpdate.push("name = ?");
      values.push(name);
    }
    if (phonenumber !== undefined && phonenumber !== '') {
      fieldsToUpdate.push("phonenumber = ?");
      values.push(phonenumber);
    }
    if (country !== undefined && country !== '') {
      fieldsToUpdate.push("country = ?");
      values.push(country);
    }

    if (fieldsToUpdate.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 });
    }

    // add the id at last for the WHERE clause 
    values.push(id);

    const query = `UPDATE contacts SET ${fieldsToUpdate.join(", ")} WHERE id = ?`;
    const stmt = db.prepare(query);
    const result = stmt.run(...values);

    return NextResponse.json({ message: "Contact updated successfully", changes: result.changes }, { status: 200 });

  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json({ error: "Failed to update contact" }, { status: 500 });
  }
}
