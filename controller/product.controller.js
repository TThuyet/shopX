export const getProducts = (req, res) => {
  console.log("list products");
  return res.status(200).json({ message: "list product" });
};

export const getProductsById = (req, res) => {
  console.log("product by id");
  return res.status(200).json({ message: "product by id" });
};

export const createProduct = (req, res) => {
  console.log("create product");
  return res.status(200).json({ message: "create product" });
};

export const updateProduct = (req, res) => {
  console.log("update product");
  return res.status(200).json({ message: "update product" });
};

export const deleteProduct = (req, res) => {
  console.log("delete product");
  return res.status(200).json({ message: "delete product" });
};
