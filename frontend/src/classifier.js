
const wasteCategories = {
  plastic: {
    name: "Plastic",
    bin: "Dry Waste",
    recommendation: "Clean and send to an appropriate plastic recycling facility."
  },
  paper: {
    name: "Paper",
    bin: "Dry Waste",
    recommendation: "Keep it clean and dry before recycling."
  },
  metal: {
    name: "Metal",
    bin: "Dry Waste",
    recommendation: "Separate metal items for recycling."
  },
  organic: {
    name: "Organic",
    bin: "Wet Waste",
    recommendation: "Segregate food scraps for composting."
  }
};

export function classifyWaste(text) {
  const input = text.toLowerCase();

  for (const category in wasteCategories) {
    if (input.includes(category)) {
      return wasteCategories[category];
    }
  }

  return {
    name: "Unknown",
    bin: "Unclassified",
    recommendation: "Please check the item manually."
  };
}
