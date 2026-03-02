const db = require('../config/mysql')


exports.getSupplierAnalysis = async (req, res) => {
    try {
        const sql = `
        SELECT 
            s.id_supplier,
            s.supplier_name,
            s.supplier_email,
            SUM(p.quantity) AS total_items_sold,
            SUM(p.total_line_value) AS total_inventory_value,
            COUNT(p.id_product) AS products_count
        FROM suppliers s
        LEFT JOIN products p ON s.id_supplier = p.id_supplier
        GROUP BY s.id_supplier, s.supplier_name, s.supplier_email
        ORDER BY total_items_sold DESC
        `
        
        const [result] = await db.execute(sql)

        res.status(200).json({
            mensaje: "Análisis de proveedores obtenido exitosamente",
            data: result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            error: 'Error al obtener análisis de proveedores'
        })
    }
}


exports.getCustomerPurchaseHistory = async (req, res) => {
    try {
        const { id } = req.params

        
        const [customer] = await db.execute(
            'SELECT * FROM customers WHERE id_customer = ?',
            [id]
        )

        if (customer.length === 0) {
            return res.status(404).json({
                error: 'Cliente no encontrado'
            })
        }

        const sql = `
        SELECT 
            t.id,
            t.transaction_id,
            t.date,
            p.id_product,
            p.product_name,
            p.product_category,
            p.unit_price,
            t.quantity AS quantity_purchased,
            (t.quantity * p.unit_price) AS total_spent
        FROM transactions t
        INNER JOIN products p ON t.id_product = p.id_product
        WHERE t.id_customer = ?
        ORDER BY t.date DESC
        `
        
        const [result] = await db.execute(sql, [id])

        
        const totalSpent = result.reduce((sum, item) => sum + item.total_spent, 0)

        res.status(200).json({
            mensaje: `Historial de compras del cliente: ${customer[0].customer_name}`,
            cliente: {
                id_customer: customer[0].id_customer,
                nombre: customer[0].customer_name,
                email: customer[0].customer_email
            },
            total_gastado: totalSpent,
            transacciones: result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            error: 'Error al obtener historial de compras'
        })
    }
}


exports.getTopProductsByCategory = async (req, res) => {
    try {
        const { category } = req.params

       
        const [productsInCategory] = await db.execute(
            'SELECT DISTINCT product_category FROM products WHERE product_category = ?',
            [category]
        )

        if (productsInCategory.length === 0) {
            return res.status(404).json({
                error: `La categoría '${category}' no existe`,
                categorias_disponibles: await getCategories()
            })
        }

        const sql = `
        SELECT 
            p.id_product,
            p.product_sku,
            p.product_name,
            p.product_category,
            p.unit_price,
            COALESCE(SUM(t.quantity), 0) AS total_vendido,
            COALESCE(SUM(t.quantity * p.unit_price), 0) AS ingresos_generados
        FROM products p
        LEFT JOIN transactions t ON p.id_product = t.id_product
        WHERE p.product_category = ?
        GROUP BY p.id_product, p.product_sku, p.product_name, p.product_category, p.unit_price
        ORDER BY ingresos_generados DESC
        `
        
        const [result] = await db.execute(sql, [category])

        
        const totalIngresos = result.reduce((sum, item) => sum + item.ingresos_generados, 0)
        const totalUnidades = result.reduce((sum, item) => sum + item.total_vendido, 0)

        res.status(200).json({
            mensaje: `Top productos en categoría: ${category}`,
            resumen: {
                total_productos: result.length,
                total_unidades_vendidas: totalUnidades,
                ingresos_totales: totalIngresos
            },
            productos: result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            error: 'Error al obtener productos estrella'
        })
    }
}


async function getCategories() {
    const [result] = await db.execute(
        'SELECT DISTINCT product_category FROM products ORDER BY product_category'
    )
    return result.map(row => row.product_category)
}


exports.getCategories = async (req, res) => {
    try {
        const sql = `
        SELECT DISTINCT product_category 
        FROM products 
        ORDER BY product_category
        `
        const [result] = await db.execute(sql)

        res.status(200).json({
            mensaje: "Categorías obtenidas exitosamente",
            data: result.map(row => row.product_category)
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            error: 'Error al obtener categorías'
        })
    }
}

