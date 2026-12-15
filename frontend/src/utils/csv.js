
// Simple CSV helpers used by the bulk student and teacher uploads

// Accepted column names for each student field (after normalizing)
const HEADER_ALIASES = {
  student_id: ["student_id", "studentid", "id", "student_no"],
  full_name: ["full_name", "fullname", "name", "student_name"],
  email: ["email", "email_id", "emailid", "mail"],
  class_name: ["class_name", "classname", "class", "grade"],
  section: ["section", "sec"],
};

export const STUDENT_FIELDS = Object.keys(HEADER_ALIASES);

// Accepted column names for each teacher field (after normalizing)
const TEACHER_HEADER_ALIASES = {
  teacher_id: ["teacher_id", "teacherid", "id", "teacher_no", "employee_id"],
  full_name: ["full_name", "fullname", "name", "teacher_name"],
  email: ["email", "email_id", "emailid", "mail"],
  phone: [
    "phone",
    "phone_number",
    "phonenumber",
    "mobile",
    "mobile_number",
    "contact",
    "contact_number",
  ],
  department: ["department", "dept"],
  subject: ["subject"],
  qualification: ["qualification", "qualifications", "degree"],
};

export const TEACHER_FIELDS = Object.keys(TEACHER_HEADER_ALIASES);

// Parse CSV text into an array of rows (handles quotes, commas inside quotes, CRLF and BOM)
export function parseCsv(text) {
  const source = text.replace(/^\uFEFF/, "");

  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < source.length; i++) {
    const char = source[i];

    if (inQuotes) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      rows.push(row);
      row = [];
    } else {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  // Ignore completely empty lines
  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

function normalizeHeader(header) {
  return header.trim().toLowerCase().replace(/[\s-]+/g, "_");
}

// Convert parsed rows into objects using the header row and a column alias map
function rowsToRecords(rows, aliases) {
  const fields = Object.keys(aliases);

  if (rows.length === 0) {
    return { records: [], missingColumns: fields };
  }

  const headers = rows[0].map(normalizeHeader);
  const columnIndex = {};

  for (const field of fields) {
    columnIndex[field] = headers.findIndex((h) => aliases[field].includes(h));
  }

  const missingColumns = fields.filter((f) => columnIndex[f] === -1);

  const records = rows.slice(1).map((cells) => {
    const record = {};

    for (const field of fields) {
      const index = columnIndex[field];
      record[field] = index === -1 ? "" : (cells[index] || "").trim();
    }

    return record;
  });

  return { records, missingColumns };
}

// Convert parsed CSV rows into student objects
export function rowsToStudents(rows) {
  const { records, missingColumns } = rowsToRecords(rows, HEADER_ALIASES);
  return { students: records, missingColumns };
}

// Convert parsed CSV rows into teacher objects
export function rowsToTeachers(rows) {
  const { records, missingColumns } = rowsToRecords(
    rows,
    TEACHER_HEADER_ALIASES
  );
  return { teachers: records, missingColumns };
}

// Build CSV text from an array of rows
export function toCsv(rows) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          let text = String(value ?? "");

          // Stop spreadsheet apps from running cells that start like formulas
          if (/^[=+\-@]/.test(text)) {
            text = `'${text}`;
          }

          return /[",\r\n]/.test(text)
            ? `"${text.replace(/"/g, '""')}"`
            : text;
        })
        .join(",")
    )
    .join("\r\n");
}

// Download text as a file in the browser
export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}