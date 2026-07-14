/* Concepts Covered: Express setup, routing, request parsing, status codes (200, 201, 404).
Your Task:
1. Create a server file (server.js).
2. Set up a port (e.g., 3000) and listen to it.
3. Write a GET /api/products route that returns a list of mock products.
4. Write a GET /api/products/:id route that retrieves a specific product using req.params. If the product doesn't exist, return a 404 status code with a clean error JSON message.
5. Write a POST /api/products route that accepts a new product via req.body (you will need the app.use(express.json()) middleware for this) and pushes it to your array.
6. Write a PUT /api/products/:id route that updates an existing product using req.params and req.body. If the product doesn't exist, return a 404 status code with a clean error JSON message.
7. Write a DELETE /api/products/:id route that deletes a product using req.params. If the product doesn't exist, return a 404 status code with a clean error JSON message.
8. Ensure that all routes return appropriate status codes (200 for successful GET, 201 for successful POST, 404 for not found, etc.) and clean JSON responses.
9. Test your API using Postman or any other API testing tool to ensure all routes work as expected.
10. Make sure to handle errors gracefully and return meaningful error messages in JSON format.

Note: You can use an in-memory array to store the products for this exercise. No database is required.
*/

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory array to store products
let products = [
    { id: 1, name: "Product 1", price: 10.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 5.99 }
];

// GET /api/products - Retrieve all products
app.get('/api/products', (req, res) => {
    res.status(200).json(products);
});

// GET /api/products/:id - Retrieve a specific product
app.get('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    if (product) {
        res.status(200).json(product);
    } else {
        res.status(404).json({ error: "Product not found" });
    }
});

// POST /api/products - Create a new product
app.post('/api/products', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// PUT /api/products/:id - Update an existing product
app.put('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    if (product) {
        product.name = req.body.name;
        product.price = req.body.price;
        res.status(200).json(product);
    } else {
        res.status(404).json({ error: "Product not found" });
    }
});

// DELETE /api/products/:id - Delete a product
app.delete('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    products = products.filter(p => p.id !== productId);
    res.status(204).json({ message: "Product deleted successfully" });
});

// Listen to PORT 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});