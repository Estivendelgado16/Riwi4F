# MegaStore Global - Backend API


![alt text](./imgs/image.png)

Backend API for customer management with support for data migration from CSV files.

## Características

- **full CRUD** of customers (Create, Read, Update, Delete)
- **data migration** from CSV files
- **Dual database connection** Dual database connection
- **to MySQL and MongoDB** File uploads

## Project structure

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

## Installation

1. **Clone the repository**
2. **Install dependecies:**
   ```bash
   cd backend
   npm install
   ```

3. **using Multer** (create `.env` file):
   ```env
   # Puerto
   PORT=3000

   # MySQL
   MYSQL_HOST=localhost
   MYSQL_USER=estiven16
   MYSQL_PASSWORD=
   MYSQL_DB=megaStore_global

   # MongoDB 
   MONGO_URI=mongodb://localhost:27017/megastore
   ```

`

## Start server

```bash
cd backend
node src/server.js
```


## Endpoints API

### CRUD of the customer



| `POST` | `/api/customers` | Create customers |
| `GET` | `/api/customers` | get all customer |
| `GET` | `/api/customers/:id` | get customer by ID |
| `PUT` | `/api/customers/:id` | update customer |
| `DELETE` | `/api/customers/:id` | delete customer |

### Migration 


| `POST` | `/api/upload-clientes` | create a .env file |

---

### example: Create customer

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









