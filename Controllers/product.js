import Product from '../Models/Product.js';

// 1. Create (POST)
export const create = async (req, res) => {
  const { name, detail, price } = req.body; // Allowlist
  const product = await Product.create({ name, detail, price });
  res.status(201).json(product); // ตอบ 201 Created
};

// 2. List (GET All)

export const list = async (req, res) => {
  throw new Error('Test Error Handling'); // ใส่ชั่วคราวเพื่อทดสอบ
  const products = await Product.find();
  res.json(products);
};
// 3. Read (GET One)
export const read = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' }); // ตอบ 404
  res.json(product);
};

// 4. Update (PUT)
export const update = async (req, res) => {
  const { name, detail, price } = req.body; // Allowlist
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { name, detail, price },
    { new: true, runValidators: true } // option บังคับตามโจทย์
  );
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

// 5. Remove (DELETE)
export const remove = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.status(204).send(); // ตอบ 204 No Content
};