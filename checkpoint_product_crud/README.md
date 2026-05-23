# Product CRUD Challenge: SQL & NoSQL Edition

Two independent Express APIs implementing the same Product CRUD logic — one with **MongoDB (Mongoose)**, one with **MySQL (mysql2)**.

## Product Fields

| Field    | Type     | Notes                  |
| -------- | -------- | ---------------------- |
| id       | auto     | ObjectId / AUTO_INCREMENT |
| name     | string   | required               |
| price    | number   | required               |
| category | string   | optional               |
| inStock  | boolean  | default: true          |

## Endpoints (same for both)

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| POST   | `/products`      | Create a product  |
| GET    | `/products`      | List all products |
| GET    | `/products/:id`  | Get one product   |
| PUT    | `/products/:id`  | Update a product  |
| DELETE | `/products/:id`  | Delete a product  |

## Structure

```
checkpoint_product_crud/
├── mongodb/
│   ├── config/db.js
│   ├── models/Product.js
│   ├── controllers/NoSQLcontroller.js
│   ├── routes/productRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── mysql/
    ├── config/db.js
    ├── controllers/SQLcontroller.js
    ├── routes/productRoutes.js
    ├── server.js
    ├── .env.example
    └── package.json
```

## Run the MongoDB version

```bash
cd mongodb
npm install
cp .env.example .env   # set MONGO_URI
npm run dev            # listens on PORT (default 5001)
```

## Run the MySQL version

```bash
cd mysql
npm install
cp .env.example .env   # set MYSQL_* vars

# Create the database first (the app will create the table automatically)
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS product_crud;"

npm run dev            # listens on PORT (default 5002)
```

## Example requests

```bash
# Create
curl -X POST http://localhost:5001/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Keyboard","price":49.99,"category":"Accessories","inStock":true}'

# List
curl http://localhost:5001/products

# Get one
curl http://localhost:5001/products/<id>

# Update
curl -X PUT http://localhost:5001/products/<id> \
  -H "Content-Type: application/json" \
  -d '{"price":39.99,"inStock":false}'

# Delete
curl -X DELETE http://localhost:5001/products/<id>
```

Swap port `5001` for `5002` to hit the MySQL version. Both expose the exact same HTTP surface.

## Logic comparison

| Operation | MongoDB (Mongoose)                       | MySQL (mysql2)                                          |
| --------- | ---------------------------------------- | ------------------------------------------------------- |
| Create    | `Product.create(data)`                   | `INSERT INTO products (...) VALUES (?, ?, ?, ?)`        |
| Read all  | `Product.find()`                         | `SELECT * FROM products`                                |
| Read one  | `Product.findById(id)`                   | `SELECT * FROM products WHERE id = ?`                   |
| Update    | `Product.findByIdAndUpdate(id, body, {new:true})` | `UPDATE products SET ... WHERE id = ?`         |
| Delete    | `Product.findByIdAndDelete(id)`          | `DELETE FROM products WHERE id = ?`                     |

All MySQL queries use parameterized statements (`?`) to prevent SQL injection.
