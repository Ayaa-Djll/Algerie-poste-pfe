import * as XLSX from 'xlsx';

export const exportToExcel = (data: Record<string, any>[], fileName: string, sheetName = 'Feuille1') => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

export const exportOperationDetailsToExcel = (
  bureau: string,
  date: string,
  sections: { titre: string; operations: { nom: string; nombre: number; montant: number }[] }[]
) => {
  const rows: Record<string, any>[] = [];
  sections.forEach((sec) => {
    rows.push({
      Section: sec.titre.toUpperCase(),
      Opération: '',
      Nombre: '',
      'Montant (DA)': '',
    });
    sec.operations.forEach((op) => {
      rows.push({
        Section: sec.titre,
        Opération: op.nom,
        Nombre: op.nombre,
        'Montant (DA)': op.montant,
      });
    });
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Opérations');
  XLSX.writeFile(workbook, `${bureau}_${date.replace(/\//g, '-')}_operations.xlsx`);
};

export const parseExcelFile = async (file: File): Promise<{ fileName: string; rowCount: number }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);
        resolve({
          fileName: file.name,
          rowCount: json.length,
        });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};
