
const cartServices = require("../services/cartServices");

const addProduct = async (req, res) => {
  const pid = Number(req.body.pid);
  const uid = Number(req.body.uid);

  if (isNaN(pid) || isNaN(uid)) {
    return res.status(400).json({ message: "Invalid Product ID or User ID" });
  }

  try {
    const result = await cartServices.addProduct(pid, uid);
    res.status(200).json({
      message: "The product was added to the cart successfully",
      cartID: result.id,
    });
  } catch (error) {
    console.error("Error adding product to cart:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getProducts = async (req, res) => {
  const uid = Number(req.params.uid);

  if (isNaN(uid)) {
    return res.status(400).json({ message: "Invalid User ID" });
  }

  try {
    const result = await cartServices.getCartItems(uid);
    res.status(200).json({ data: result });
  } catch (error) {
    console.error("Error retrieving cart items:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteProduct = async (req, res) => {
  const cid = Number(req.params.cid);

  if (isNaN(cid)) {
    return res.status(400).json({ message: "Invalid Cart Item ID" });
  }

  try {
    await cartServices.deleteCartItem(cid);
    res.status(200).json({ message: "Cart item deleted successfully" });
  } catch (error) {
    console.error("Error deleting cart item:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { addProduct, getProducts, deleteProduct };
