import mongoose from "mongoose";
import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import { stockOfVariant } from "../dao/product.dao.js";
import paymentModel from "../models/payment.model.js";
import {
  createOrder,
  verifyPaymentSignature,
} from "../services/payment.service.js";

export const addToCart = async (req, res) => {
  try {
    const productId = req.params.productId || req.body.productId;
    let variantId = req.params.variantId || req.body.variantId;
    if (!variantId || variantId === "null" || variantId === "undefined") {
      variantId = null;
    }

    const quantity = Math.max(1, Number(req.body.quantity) || 1);

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID",
        success: false,
      });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        message: "product not found",
        success: false,
      });
    }

    let variant = null;
    if (variantId) {
      const variantsList = product.varients || product.variants || [];
      variant = variantsList.find(
        (v) => v._id && v._id.toString() === variantId.toString(),
      );
      if (!variant) {
        return res.status(404).json({
          message: "variant not found on this product",
          success: false,
        });
      }
    }

    const stock = await stockOfVariant(productId, variantId);

    let cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) {
      cart = await cartModel.create({ user: req.user._id, items: [] });
    }

    const isProductAlreadyInCart = cart.items.find((item) => {
      const matchesProduct = item.product.toString() === productId.toString();
      const matchesVariant = variantId
        ? item.variant?.toString() === variantId.toString()
        : !item.variant;
      return matchesProduct && matchesVariant;
    });

    if (isProductAlreadyInCart) {
      const quantityInCart = Number(isProductAlreadyInCart.quantity) || 0;
      if (quantityInCart + quantity > stock) {
        return res.status(400).json({
          message: `Only ${stock} items left in stock and you already have ${quantityInCart} in your cart`,
          success: false,
        });
      }

      isProductAlreadyInCart.quantity = quantityInCart + quantity;
      await cart.save();

      const updatedCart = await cartModel
        .findOne({ user: req.user._id })
        .populate("items.product");
      return res.status(200).json({
        message: "Cart updated successfully",
        success: true,
        cart: updatedCart,
      });
    }

    if (quantity > stock) {
      return res.status(400).json({
        message: `Only ${stock} items left in stock`,
        success: false,
      });
    }

    const itemPrice = variant?.price ||
      product.price || { amount: 0, currency: "INR" };

    cart.items.push({
      product: productId,
      variant: variantId || undefined,
      quantity,
      price: {
        amount: Number(itemPrice.amount) || 0,
        currency: itemPrice.currency || "INR",
      },
    });
    await cart.save();

    const updatedCart = await cartModel
      .findOne({ user: req.user._id })
      .populate("items.product");
    return res.status(200).json({
      message: "product added in cart successfully",
      success: true,
      cart: updatedCart,
    });
  } catch (err) {
    console.error("Error in addToCart:", err);
    return res.status(500).json({
      message: err.message || "Failed to add product to cart",
      success: false,
    });
  }
};

export const getCart = async (req, res) => {
  try {
    const user = req.user;

    let cart = await cartModel
      .findOne({
        user: user._id,
      })
      .populate("items.product");

    if (!cart) {
      cart = await cartModel.create({
        user: user._id,
        items: [],
      });
      return res.status(200).json({
        success: true,
        cart,
        subtotal: { amount: 0, currency: "INR" },
        totalQuantity: 0,
      });
    }

    let isPriceChanged = false;

    let subtotalAmount = 0;
    let totalQuantity = 0;
    // Loop through cart items and sync with current live price
    cart.items.forEach((item) => {
      if (!item.product) return;

      const product = item.product;
      let currentPrice = null;

      // If item has a variant, get the variant's latest price
      if (item.variant) {
        const variantsList = product.varients || product.variants || [];
        const matchedVariant = variantsList.find(
          (v) => v._id && v._id.toString() === item.variant.toString(),
        );
        currentPrice = matchedVariant?.price || product.price;
      } else {
        currentPrice = product.price;
      }

      // If the live price differs from the stored price, update it
      if (currentPrice && currentPrice.amount !== item.price.amount) {
        item.price.amount = currentPrice.amount;
        item.price.currency = currentPrice.currency || item.price.currency;
        isPriceChanged = true;
      }
      const qty = Number(item.quantity) || 1;
      const unitPrice = Number(currentPrice?.amount ?? item.price?.amount ?? 0);
      subtotalAmount += unitPrice * qty;
      totalQuantity += qty;
    });

    // Save updated cart to DB only if any price changed
    if (isPriceChanged) {
      await cart.save();
    }

    return res.status(200).json({
      message: "cart fetched successfully",
      success: true,
      cart,
      subtotal: {
        amount: subtotalAmount,
        currency: "INR",
      },
      totalQuantity,
    });
  } catch (err) {
    console.error("Error in getCart:", err);
    return res.status(500).json({
      message: err.message || "Failed to fetch cart",
      success: false,
    });
  }
};

export const IncrementCartItemQuantity = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const hasVariant = Boolean(
      variantId && variantId !== "null" && variantId !== "undefined",
    );

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        message: "product not found",
        success: false,
      });
    }

    const cart = await cartModel.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "cart not found",
        success: false,
      });
    }

    const stock = await stockOfVariant(
      productId,
      hasVariant ? variantId : null,
    );

    const itemInCart = cart.items.find((item) => {
      if (hasVariant) {
        return (
          item.product.toString() === productId &&
          item.variant?.toString() === variantId.toString()
        );
      }
      return item.product.toString() === productId && !item.variant;
    });

    if (!itemInCart) {
      return res.status(404).json({
        message: "Item not found in cart",
        success: false,
      });
    }

    const itemQuantityInCart = itemInCart.quantity || 0;

    if (itemQuantityInCart + 1 > stock) {
      return res.status(400).json({
        message: `Only ${stock} items left in stock, and you already have ${itemQuantityInCart} in your cart`,
        success: false,
      });
    }

    itemInCart.quantity = itemQuantityInCart + 1;
    await cart.save();

    const updatedCart = await cartModel
      .findOne({ user: req.user._id })
      .populate("items.product");

    return res.status(200).json({
      message: "Cart item quantity incremented successfully",
      success: true,
      cart: updatedCart,
    });
  } catch (err) {
    console.error("Error in IncrementCartItemQuantity:", err);
    return res.status(500).json({
      message: err.message || "Failed to increment cart item quantity",
      success: false,
    });
  }
};
export const DecrementCartItemQuantity = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const hasVariant = Boolean(
      variantId && variantId !== "null" && variantId !== "undefined",
    );

    // 1. Verify the product exists
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }

    // 2. Find the user's cart
    const cart = await cartModel.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }

    // 3. Locate the item in the cart (handling both variant & non-variant products)
    const itemInCart = cart.items.find((item) => {
      if (hasVariant) {
        return (
          item.product.toString() === productId &&
          item.variant?.toString() === variantId.toString()
        );
      }
      return item.product.toString() === productId && !item.variant;
    });

    if (!itemInCart) {
      return res.status(404).json({
        message: "Item not found in cart",
        success: false,
      });
    }

    // 4. Condition check: minimum quantity must be 1 (cannot decrement below 1)
    if (itemInCart.quantity <= 1) {
      return res.status(400).json({
        message: "Quantity cannot be less than 1",
        success: false,
      });
    }

    // 5. Decrement quantity by 1 and save
    itemInCart.quantity -= 1;
    await cart.save();

    // 6. Return populated cart
    const updatedCart = await cartModel
      .findOne({ user: req.user._id })
      .populate("items.product");

    return res.status(200).json({
      message: "Cart item quantity decremented successfully",
      success: true,
      cart: updatedCart,
    });
  } catch (err) {
    console.error("Error in DecrementCartItemQuantity:", err);
    return res.status(500).json({
      message: err.message || "Failed to decrement cart item quantity",
      success: false,
    });
  }
};

export const deleteCartItem = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const hasVariant = Boolean(
      variantId && variantId !== "null" && variantId !== "undefined",
    );

    // 1. Find user's cart
    const cart = await cartModel.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }

    // 2. Locate the index of the item to delete (handling variant & non-variant products)
    const itemIndex = cart.items.findIndex((item) => {
      if (hasVariant) {
        return (
          item.product.toString() === productId &&
          item.variant?.toString() === variantId.toString()
        );
      }
      return item.product.toString() === productId && !item.variant;
    });

    if (itemIndex === -1) {
      return res.status(404).json({
        message: "Item not found in cart",
        success: false,
      });
    }

    // 3. Remove the item from cart array
    cart.items.splice(itemIndex, 1);
    await cart.save();

    // 4. Fetch populated cart and calculate updated subtotal & totalQuantity
    const updatedCart = await cartModel
      .findOne({ user: req.user._id })
      .populate("items.product");

    let subtotalAmount = 0;
    let totalQuantity = 0;

    updatedCart.items.forEach((item) => {
      if (!item.product) return;
      const qty = Number(item.quantity) || 1;
      totalQuantity += qty;
      const unitPrice = Number(
        item.price?.amount || item.product?.price?.amount || 0,
      );
      subtotalAmount += unitPrice * qty;
    });

    return res.status(200).json({
      message: "Item removed from cart successfully",
      success: true,
      cart: updatedCart,
      subtotal: {
        amount: subtotalAmount,
        currency: "INR",
      },
      totalQuantity,
    });
  } catch (err) {
    console.error("Error in deleteCartItem:", err);
    return res.status(500).json({
      message: err.message || "Failed to remove item from cart",
      success: false,
    });
  }
};

export const createOrderController = async (req, res) => {
  try {
    const cart = await cartModel
      .findOne({ user: req.user })
      .populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    let totalAmount = 0;
    cart.items.forEach((item) => {
      if (!item.product) return;
      const qty = Number(item.quantity) || 1;
      const unitPrice = Number(
        item.price?.amount ?? item.product?.price?.amount ?? 0,
      );
      totalAmount += unitPrice * qty;
    });

    if (totalAmount <= 0) {
      return res.status(400).json({
        message: "Invalid cart total",
        success: false,
      });
    }
    const order = await createOrder({
      amount: totalAmount,
      currency: "INR",
    });

    await paymentModel.create({
      user: req.user._id,
      razorpay_order_id: order.id,
      amount: totalAmount,
      currency: order.currency,
      status: "pending",
    });

    return res.status(200).json({
      message: "order created successfully",
      success: true,
      order,
    });
  } catch (err) {
    console.error("Error in createOrderController:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Failed to create order",
    });
  }
};

//verify the razorpay signature.

export const verifyPaymentController = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        message: "Missing payment verification details",
        success: false,
      });
    }
    const payment_details = await paymentModel.findOne({
      user: req.user._id,
      razorpay_order_id,
    });
    if (!payment_details) {
      return res.status(404).json({
        message: "Payment details not found",
        success: false,
      });
    }

    const isValid = verifyPaymentSignature({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    if (!isValid) {
      payment_details.status = "failed";
      await payment_details.save();

      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    payment_details.razorpay_payment_id = razorpay_payment_id;
    payment_details.razorpay_signature = razorpay_signature;
    payment_details.status = "success";
    await payment_details.save();

    // clear user's cart after successful payment
    await cartModel.findOneAndUpdate(
      { user: req.user._id },
      { $set: { items: [] } },
    );

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      payment: payment_details,
    });
  } catch (err) {
    console.error("Error in verifyPaymentController:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Payment verification error",
    });
  }
};
