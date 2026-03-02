const db = require('../config/mysql');
const fs = require('fs');
const csv = require('csv-parser');
const XLSX = require('xlsx');

const uploadClientes = async (req, res) => {
    
    if (!req.file) {
        return res.status(400).json({ error: 'No se recibió ningún archivo' });
    }

    const resultados = [];
    const filePath = req.file.path;
    const fileExtension = req.file.originalname.split('.').pop().toLowerCase();


    try {
        if (fileExtension === 'csv') {
            
            await processCSV(filePath, resultados);
        } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
            
            await processXLSX(filePath, resultados);
        } else {
            fs.unlinkSync(filePath);
            return res.status(400).json({ error: 'Formato de archivo no soportado. Use CSV o XLSX' });
        }

        
        if (resultados.length === 0) {
            fs.unlinkSync(filePath);
            return res.status(400).json({ error: 'El archivo está vacío' });
        }

        
        let procesados = 0;
        let errores = [];

        for (const fila of resultados) {
            const sql = `INSERT INTO customers (customer_name, customer_email, customer_phone, customer_address) VALUES (?, ?, ?, ?)`;
            
            
            const valores = [
                fila.customer_name || fila.nombre || 'Sin nombre',
                fila.customer_email || fila.email || 'Sin email',
                fila.customer_phone || fila.telefono || 'Sin teléfono',
                fila.customer_address || fila.ciudad || 'Sin dirección'
            ];

            try {
                await db.execute(sql, valores);
            } catch (err) {
                console.error("Error al insertar fila:", err.message);
                errores.push(err.message);
            }
            procesados++;

            
            if (procesados === resultados.length) {
                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

                res.json({
                    mensaje: 'Migración completada',
                    formato: fileExtension,
                    total_filas: resultados.length,
                    insertados: resultados.length - errores.length,
                    fallidos: errores.length,
                    detalles_errores: errores.length > 0 ? errores.slice(0, 5) : []
                });
            }
        }

    } catch (error) {
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        res.status(500).json({ error: 'Error al procesar el archivo: ' + error.message });
    }
};


function processCSV(filePath, resultados) {
    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => resultados.push(data))
            .on('end', () => resolve())
            .on('error', (error) => reject(error));
    });
}


function processXLSX(filePath, resultados) {
    return new Promise((resolve, reject) => {
        try {
            const workbook = XLSX.readFile(filePath);
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            const data = XLSX.utils.sheet_to_json(worksheet);
            
            
            data.forEach(row => resultados.push(row));
            
            resolve();
        } catch (error) {
            reject(error);
        }
    });
}

module.exports = { uploadClientes };
