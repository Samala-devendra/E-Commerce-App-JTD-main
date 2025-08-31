const orderServices = require("../services/orderServices");

const addOrder = async (req, res) => {
  const sellerName = req.body.seller;
  const pid = Number(req.body.pid);
  const uid = Number(req.body.uid);
  const quantity = Number(req.body.quantity);

  if (!sellerName || isNaN(pid) || isNaN(uid) || isNaN(quantity)) {
    return res.status(400).json({ message: "Invalid input data" });
  }

  try {
    const sellerInfo = await orderServices.getsellerdetails(sellerName);
    if (!sellerInfo) {
      return res.status(404).json({ message: "Seller not found" });
    }

    const sid = sellerInfo.id;
    const result = await orderServices.addOrder(sid, pid, uid, quantity);

    res.status(200).json({
      message: "Order added successfully",
      orderID: result.order_id,
    });
  } catch (error) {
    console.error("Error adding order:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getOrders = async (req, res) => {
  const uid = Number(req.params.id);

  if (isNaN(uid)) {
    return res.status(400).json({ message: "Invalid User ID" });
  }

  try {
    const data = await orderServices.getOrders(uid);
    res.status(200).json({ data });
  } catch (error) {
    console.error("Error getting user orders:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getOrdersofSeller = async (req, res) => {
  const uid = Number(req.params.id);

  if (isNaN(uid)) {
    return res.status(400).json({ message: "Invalid Seller ID" });
  }

  try {
    const data = await orderServices.getOrdersofSeller(uid);
    res.status(200).json({ data });
  } catch (error) {
    console.error("Error getting seller orders:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteOrder = async (req, res) => {
  const orderId = Number(req.params.order_id);

  if (isNaN(orderId)) {
    return res.status(400).json({ message: "Invalid Order ID" });
  }

  try {
    await orderServices.deleteOrder(orderId);
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const editStatus = async (req, res) => {
  const orderId = Number(req.params.order_id);
  const status = req.body.status;

  if (isNaN(orderId) || !status) {
    return res.status(400).json({ message: "Invalid input for status update" });
  }

  try {
    await orderServices.editStatus(orderId, status);
    res.status(200).json({ message: `The order status updated to '${status}' successfully` });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  addOrder,
  getOrders,
  getOrdersofSeller,
  deleteOrder,
  editStatus,
};
