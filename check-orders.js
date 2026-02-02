import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/sasyalabh";

async function checkOrders() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);

    console.log("✅ Connected to database");

    // Get all orders
    const orders = await mongoose.connection.db.collection('orders').find({}).toArray();

    console.log(`\n📊 Found ${orders.length} orders in database:\n`);

    orders.forEach((order, i) => {
      console.log(`Order ${i + 1}:`);
      console.log(`  ID: ${order._id}`);
      console.log(`  Customer: ${order.customer}`);
      console.log(`  Total Amount: ₹${order.totalAmount}`);
      console.log(`  Order Status: ${order.orderStatus}`);
      console.log(`  Payment Status: ${order.paymentStatus}`);
      console.log(`  Items: ${order.items?.length || 0}`);
      console.log(`  Created: ${order.createdAt}`);
      console.log(`  Updated: ${order.updatedAt}`);
      console.log('---');
    });

    await mongoose.connection.close();
    console.log("✅ Database connection closed");
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

checkOrders();

