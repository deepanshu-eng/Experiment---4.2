const Card = require("../models/card");

const updateCard = async (req, res) => {
  try {
    const updated = await Card.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = updateCard;
