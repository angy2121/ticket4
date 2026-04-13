function shippingRules(weight, isInternational, isUrgent) {
  let shippingType = "standard";
  let extraCost = false;

  if (weight > 10) {
    extraCost = true;
  }

  if (isInternational && !isUrgent) {
    shippingType = "international";
  }

  if (isUrgent) {
    shippingType = "priority";
  }

  return { shippingType, extraCost };
}