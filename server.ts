import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("agency.db");

// Initialize database and handle migrations
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_name TEXT,
    business_type TEXT,
    pages TEXT,
    requirements TEXT,
    plan_name TEXT,
    email TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    subject TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    sender TEXT,
    text TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Migration: Ensure 'email' column exists in 'orders'
try {
  db.prepare("SELECT email FROM orders LIMIT 1").get();
} catch (e) {
  console.log("Adding 'email' column to 'orders' table...");
  db.exec("ALTER TABLE orders ADD COLUMN email TEXT");
}

// Migration: Ensure 'order_id' column exists in 'chat_messages'
try {
  db.prepare("SELECT order_id FROM chat_messages LIMIT 1").get();
} catch (e) {
  console.log("Adding 'order_id' column to 'chat_messages' table...");
  db.exec("ALTER TABLE chat_messages ADD COLUMN order_id INTEGER");
}

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  app.use(express.json());

  // API Routes
  app.post("/api/orders", (req, res) => {
    const { business_name, business_type, pages, requirements, plan_name, email } = req.body;
    const stmt = db.prepare("INSERT INTO orders (business_name, business_type, pages, requirements, plan_name, email) VALUES (?, ?, ?, ?, ?, ?)");
    const info = stmt.run(business_name, business_type, pages, requirements, plan_name, email);
    res.json({ id: info.lastInsertRowid });
  });

  app.post("/api/messages", (req, res) => {
    const { name, email, subject, message } = req.body;
    const stmt = db.prepare("INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
    const info = stmt.run(name, email, subject, message);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/client/order", (req, res) => {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: "Email is required" });
    
    const order = db.prepare("SELECT * FROM orders WHERE email = ? ORDER BY created_at DESC LIMIT 1").get(email);
    if (!order) return res.status(404).json({ error: "Order not found" });
    
    const chat = db.prepare("SELECT * FROM chat_messages WHERE order_id = ? ORDER BY created_at ASC").all(order.id);
    res.json({ order, chat });
  });

  app.delete("/api/orders/:id", (req, res) => {
    const password = req.headers.authorization;
    const { id } = req.params;
    console.log(`DELETE request for order ${id}`);

    if (password !== "21-07-2013zyntrix_05") {
      console.warn(`Unauthorized delete attempt for order ${id}`);
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const orderStmt = db.prepare("DELETE FROM orders WHERE id = ?");
      const chatStmt = db.prepare("DELETE FROM chat_messages WHERE order_id = ?");
      
      const orderResult = orderStmt.run(id);
      const chatResult = chatStmt.run(id);
      
      console.log(`Successfully deleted order ${id}. Rows affected: ${orderResult.changes}, Chat messages deleted: ${chatResult.changes}`);
      res.json({ success: true });
    } catch (error) {
      console.error(`Error deleting order ${id}:`, error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/dev/data", (req, res) => {
    const password = req.headers.authorization;
    if (password !== "21-07-2013zyntrix_05") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const orders = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
    const messages = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
    
    // For each order, get its chat
    const ordersWithChat = orders.map(order => {
      const chat = db.prepare("SELECT * FROM chat_messages WHERE order_id = ? ORDER BY created_at ASC").all(order.id);
      return { ...order, chat };
    });
    
    res.json({ orders: ordersWithChat, messages });
  });

  // Socket.io
  io.on("connection", (socket) => {
    console.log("A user connected");

    socket.on("join_order_chat", (orderId) => {
      socket.join(`order_${orderId}`);
      console.log(`User joined chat for order ${orderId}`);
    });

    socket.on("send_message", (data) => {
      const { order_id, sender, text } = data;
      const stmt = db.prepare("INSERT INTO chat_messages (order_id, sender, text) VALUES (?, ?, ?)");
      stmt.run(order_id, sender, text);
      io.to(`order_${order_id}`).emit("receive_message", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
