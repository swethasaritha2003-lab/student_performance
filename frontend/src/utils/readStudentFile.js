import { parseCsv, rowsToStudents, rowsToTeachers } from "./csv";

// Read a File as text (used for .csv files)
function readAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read the file."));

    reader.readAsText(file);
  });
}

// Excel cells can be numbers, dates or empty, so convert everything to text
function cellToText(cell) {
  if (cell === null || cell === undefined) return "";

  if (cell instanceof Date) {
    return cell.toISOString().slice(0, 10);
  }

  return String(cell);
}

// Read a .csv or .xlsx file and return its rows as arrays of text
async function readRows(file) {
  const fileName = file.name.toLowerCase();

  let rows;

  if (fileName.endsWith(".csv")) {
    rows = parseCsv(await readAsText(file));
  } else if (fileName.endsWith(".xlsx")) {
    // Load the Excel reader only when an Excel file is selected
    const { default: readXlsxFile } = await import("read-excel-file");

    let excelRows;

    try {
      // Reads the first sheet of the workbook
      excelRows = await readXlsxFile(file);
    } catch {
      throw new Error(
        "Unable to read this Excel file. Make sure it is a valid .xlsx file."
      );
    }

    rows = excelRows
      .map((row) => row.map(cellToText))
      .filter((row) => row.some((cell) => cell.trim() !== ""));
  } else if (fileName.endsWith(".xls")) {
    throw new Error(
      "Old .xls files are not supported. Open the file in Excel and save it as .xlsx or .csv."
    );
  } else {
    throw new Error("Please select a .csv or .xlsx file.");
  }

  return rows;
}

// Returns { students, missingColumns }
export async function readStudentFile(file) {
  return rowsToStudents(await readRows(file));
}

// Returns { teachers, missingColumns }
export async function readTeacherFile(file) {
  return rowsToTeachers(await readRows(file));
}