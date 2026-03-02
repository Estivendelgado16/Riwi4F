const db = require('../config/mysql')


exports.createCustomer = async (req, res) => {
    try {
        const {
            customer_name,
            customer_email,
            customer_address,
            customer_phone
        } = req.body;

        const sql = `
        INSERT INTO customers (customer_name, customer_email, customer_address, customer_phone)
        VALUES (?,?,?,?)
        `
        const [result] = await db.execute(sql, [
            customer_name,
            customer_email,
            customer_address,
            customer_phone
        ])

        res.status(201).json({
            mensaje: "Cliente creado exitosamente",
            id: result.insertId
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'Error al crear cliente'
        })
    }
}


exports.getAllCustomers = async (req, res) => {
    try {
        const sql = `SELECT * FROM customers`
        const [result] = await db.execute(sql)

        res.status(200).json({
            mensaje: "Clientes obtenidos exitosamente",
            data: result
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'Error al obtener clientes'
        })
    }
}


exports.getCustomerById = async (req, res) => {
    try {
        const { id } = req.params
        const sql = `SELECT * FROM customers WHERE customer_id = ?`
        const [result] = await db.execute(sql, [id])

        if (result.length === 0) {
            return res.status(404).json({
                error: 'Cliente no encontrado'
            })
        }

        res.status(200).json({
            mensaje: "Cliente obtenido exitosamente",
            data: result[0]
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'Error al obtener cliente'
        })
    }
}


exports.updateCustomer = async (req, res) => {
    try {
        const { id } = req.params
        const {
            customer_name,
            customer_email,
            customer_address,
            customer_phone
        } = req.body;

        const sql = `
        UPDATE customers 
        SET customer_name = ?, customer_email = ?, customer_address = ?, customer_phone = ?
        WHERE customer_id = ?
        `
        const [result] = await db.execute(sql, [
            customer_name,
            customer_email,
            customer_address,
            customer_phone,
            id
        ])

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Cliente no encontrado'
            })
        }

        res.status(200).json({
            mensaje: "Cliente actualizado exitosamente"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'Error al actualizar cliente'
        })
    }
}


exports.deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params
        const sql = `DELETE FROM customers WHERE customer_id = ?`
        const [result] = await db.execute(sql, [id])

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Cliente no encontrado'
            })
        }

        res.status(200).json({
            mensaje: "Cliente eliminado exitosamente"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'Error al eliminar cliente'
        })
    }
}
