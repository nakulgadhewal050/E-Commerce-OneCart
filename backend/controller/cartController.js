import User from '../model/userModel.js';

export const addToCart = async (req , res) => {
    try {
          const userId = req.userId;
          if (!userId) return res.status(401).json({ message: "Unauthorized" });

          const { itemId, size } = req.body;
          if (!itemId || !size) return res.status(400).json({ message: "itemId and size are required" });

          const userData  = await User.findById(userId);
          if (!userData){
            return res.status(404).json({message: "User not found"});
          }

          let cartData = userData.cartData || {};

          if (!cartData[itemId]) cartData[itemId] = {};
          cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

          await User.findByIdAndUpdate(userId, { cartData }, { new: true });
          return res.status(200).json({message: "Item added to cart successfully", cartData});

    } catch (error) {
        console.error("Error adding to cart:", error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export const UpdateCart = async (req , res) => {
    try {
        const userId = req.userId;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const { itemId, size, quantity } = req.body;
        if (!itemId || !size || typeof quantity !== 'number') {
          return res.status(400).json({ message: "itemId, size and numeric quantity are required" });
        }

        const userData  = await User.findById(userId);
        if (!userData) return res.status(404).json({ message: "User not found" });

        let cartData = userData.cartData || {};

        if (!cartData[itemId]) cartData[itemId] = {};

        if (quantity <= 0) {
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) delete cartData[itemId];
        } else {
            cartData[itemId][size] = quantity;
        }

        await User.findByIdAndUpdate(userId, { cartData }, { new: true });

        return res.status(200).json({message: "Cart updated successfully", cartData});

    } catch (error) {
        console.log("Error updating cart:", error);
        return res.status(500).json({message: "Cart update failed"});
    }
}

export const getUserCart = async (req, res) => {

    try {
        const userId = req.userId;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const userData = await User.findById(userId);
        if (!userData) return res.status(404).json({ message: "User not found" });

        let cartData = userData.cartData || {};

        return res.status(200).json({cartData});
    

    } catch (error) {
        console.error("Error fetching cart data:", error);
        return res.status(500).json({message: "getUserCart error"});
    }

}