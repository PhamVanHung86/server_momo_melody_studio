// 🌸 Script vá dữ liệu 1 lần: gán shipped = false (tường minh) cho các
// subscription đang THIẾU field `shipped` trong MongoDB, đồng thời in ra
// tên database + thống kê để đối chiếu local vs production.
//
// Cách chạy (từ thư mục server/):
//   node scripts/backfillShipped.js
//
// ⚠️ Script chạy trên DB của MONGODB_URI trong file .env HIỆN TẠI. Muốn vá
// DB production thì .env phải trỏ tới DB production (hoặc truyền biến tạm:
//   MONGODB_URI="..." node scripts/backfillShipped.js).
//
// AN TOÀN chạy nhiều lần (idempotent): chỉ đụng bản ghi chưa có field.

import "dotenv/config";
import mongoose from "mongoose";
import MailClubSubscription from "../models/MailClubSubscription.js";

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Đã kết nối MongoDB");
  console.log("🗄️  Host:", mongoose.connection.host);
  console.log("🗄️  Database:", mongoose.connection.name);

  const total = await MailClubSubscription.countDocuments();
  const missing = await MailClubSubscription.countDocuments({
    shipped: { $exists: false },
  });
  const shippedTrue = await MailClubSubscription.countDocuments({
    shipped: true,
  });
  console.log(
    `📊 Tổng: ${total} | thiếu field shipped: ${missing} | đã shipped=true: ${shippedTrue}`,
  );

  const result = await MailClubSubscription.updateMany(
    { shipped: { $exists: false } },
    { $set: { shipped: false } },
  );

  console.log(`✅ Hoàn tất: đã vá ${result.modifiedCount} bản ghi.`);

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("❌ Lỗi khi chạy script:", err);
  process.exit(1);
});
