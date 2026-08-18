import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, default: "admin" },
  },
  { timestamps: true }
);

const MaterialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    icon: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const TransportRateSchema = new mongoose.Schema(
  {
    materialId: { type: mongoose.Schema.Types.ObjectId, ref: "Material", required: true },
    route: { from: { type: String, required: true }, to: { type: String, required: true } },
    pricePerTon: { type: Number, required: true },
    currency: { type: String, default: "EGP" },
    region: { type: String, required: true },
    whatsappMessage: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const FAQSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  const User = mongoose.models.User || mongoose.model("User", UserSchema);
  const Material = mongoose.models.Material || mongoose.model("Material", MaterialSchema);
  const TransportRate = mongoose.models.TransportRate || mongoose.model("TransportRate", TransportRateSchema);
  const FAQ = mongoose.models.FAQ || mongoose.model("FAQ", FAQSchema);

  // Clear existing data
  await User.deleteMany({});
  await Material.deleteMany({});
  await TransportRate.deleteMany({});
  await FAQ.deleteMany({});

  // Seed Admin User
  const hashedPassword = await bcryptjs.hash("Hell0W0rld", 12);
  await User.create({
    email: "latif@ribbiteg.com",
    password: hashedPassword,
    name: "اللطيف",
    role: "admin",
  });
  console.log("Seeded admin user: latif@ribbit.com");

  // Seed Materials
  const materials = await Material.insertMany([
    { name: "فوسفات", icon: "phosphate" },
    { name: "أسمنت", icon: "cement" },
    { name: "رمل", icon: "sand" },
    { name: "حديد", icon: "iron" },
    { name: "حجر جيري", icon: "limestone" },
  ]);
  console.log(`Seeded ${materials.length} materials`);

  // Seed Transport Rates
  const rates = await TransportRate.insertMany([
    {
      materialId: materials[0]._id,
      route: { from: "سفاجا", to: "أسوان" },
      pricePerTon: 185,
      region: "صعيد مصر",
      whatsappMessage: "أريد حجز نقل فوسفات من سفاجا إلى أسوان",
    },
    {
      materialId: materials[0]._id,
      route: { from: "سفاجا", to: "الإسكندرية" },
      pricePerTon: 240,
      region: "الوجه البحري",
      whatsappMessage: "أريد حجز نقل فوسفات من سفاجا إلى الإسكندرية",
    },
    {
      materialId: materials[0]._id,
      route: { from: "أسوان", to: "سفاجا" },
      pricePerTon: 310,
      region: "صعيد مصر",
      whatsappMessage: "أريد حجز نقل فوسفات من أسوان إلى سفاجا",
    },
    {
      materialId: materials[1]._id,
      route: { from: "حلوان", to: "القاهرة" },
      pricePerTon: 150,
      region: "القاهرة الكبرى",
      whatsappMessage: "أريد حجز نقل أسمنت من حلوان إلى القاهرة",
    },
    {
      materialId: materials[2]._id,
      route: { from: "العين السخنة", to: "القاهرة" },
      pricePerTon: 120,
      region: "القاهرة الكبرى",
      whatsappMessage: "أريد حجز نقل رمل من العين السخنة إلى القاهرة",
    },
    {
      materialId: materials[3]._id,
      route: { from: "بورسعيد", to: "القاهرة" },
      pricePerTon: 200,
      region: "الوجه البحري",
      whatsappMessage: "أريد حجز نقل حديد من بورسعيد إلى القاهرة",
    },
  ]);
  console.log(`Seeded ${rates.length} transport rates`);

  // Seed FAQs
  const faqs = await FAQ.insertMany([
    {
      question: "ما هو الحد الأدنى للحمولة المطلوب تنفيذها؟",
      answer: "نحن نختص بالنقل الثقيل والمشاريع الكبرى، الحد الأدنى للطلب الواحد هو حمولة تريلة أو ما يعادلها حسب نوع المادة المنقولة.",
      order: 1,
    },
    {
      question: "كيف يتم تحديث الأسعار وكيف أضمن دقتها؟",
      answer: "يتم تحديث الأسعار يومياً في تمام الساعة 9 صباحاً عبر فريقنا الميداني في المحاجر ومواقع التحميل لضمان دقة الأسعار ومطابقتها للسوق.",
      order: 2,
    },
    {
      question: "هل الأسعار الموضحة شاملة ضريبة القيمة المضافة؟",
      answer: "نعم، التزاماً منا بالشفافية واللوائح الضريبية المصرية، جميع الأسعار المعلنة في التطبيق شاملة ضريبة القيمة المضافة.",
      order: 3,
    },
  ]);
  console.log(`Seeded ${faqs.length} FAQs`);

  await mongoose.disconnect();
  console.log("Seed completed successfully!");
}

seed().catch(console.error);
