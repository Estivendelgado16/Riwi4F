# MegaStore Global - Backend API


![alt text](./imgs/image.png)

API backend para gestión de clientes con soporte para migración de datos desde archivos CSV.

## 🚀 Características

- **CRUD completo** de clientes (Create, Read, Update, Delete)
- **Migración de datos** desde archivos CSV
- **Conexión dual** a MySQL y MongoDB
- **Subida de archivos** con Multer

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── app.js                    
│   ├── server.js                 
│   ├── config/
│   │   ├── mysql.js              
│   │   └── mongo.js              
│   ├── controllers/
│   │   ├── customerController.js 
│   │   └── migrationController.js 
│   ├── routes/
│   │   ├── customerRoute.js    
│   │   └── migrationRoute.js     
│   └── uploads/                  
├── .env                          
├── package.json               
└── README.md                     
```

## Instalación

1. **Clonar el repositorio**
2. **Instalar dependencias:**
   ```bash
   cd backend
   npm install
   ```

3. **Configurar variables de entorno** (crear archivo `.env`):
   ```env
   # Puerto
   PORT=3000

   # MySQL
   MYSQL_HOST=localhost
   MYSQL_USER=estiven16
   MYSQL_PASSWORD=tu_password
   MYSQL_DB=megaStore_global

   # MongoDB 
   MONGO_URI=mongodb://localhost:27017/megastore
   ```

`

## Iniciar el Servidor

```bash
cd backend
node src/server.js
```


## Endpoints API

### CRUD de Clientes



| `POST` | `/api/customers` | Crear cliente |
| `GET` | `/api/customers` | Obtener todos los clientes |
| `GET` | `/api/customers/:id` | Obtener cliente por ID |
| `PUT` | `/api/customers/:id` | Actualizar cliente |
| `DELETE` | `/api/customers/:id` | Eliminar cliente |

### Migración


| `POST` | `/api/upload-clientes` | Subir archivo CSV con clientes |

---

### Ejemplo: Crear Cliente

**Request:**
```http
POST http://localhost:3000/api/customers
Content-Type: application/json

{
    "customer_name": "Juan Pérez",
    "customer_email": "juan@ejemplo.com",
    "customer_address": "Calle 123, Ciudad",
    "customer_phone": "+1234567890"
}
```









