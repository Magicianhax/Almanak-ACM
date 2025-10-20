// Almanak Deposit Multiplier Calculator
export function calculateAlmanakMultiplier(amount) {
  if (amount < 500) {
    return { multiplier: 1.0, tier: "Below $500 - No multiplier" };
  } else if (amount >= 500 && amount <= 25000) {
    const multiplier = 1.0 + ((amount - 500) / (25000 - 500)) * 4.0;
    return { 
      multiplier: parseFloat(multiplier.toFixed(1)), 
      tier: "$500 to $25,000 - Linear scaling from 1.0x to 5.0x" 
    };
  } else {
    return { multiplier: 5.0, tier: "Above $25,000 - Capped at 5.0x" };
  }
}

// Reverse calculator for Almanak - given a target multiplier, find the required amount
export function reverseAlmanakMultiplier(targetMultiplier) {
  if (targetMultiplier < 1.0) {
    return { amount: 0, error: "Multiplier cannot be less than 1.0x" };
  } else if (targetMultiplier === 1.0) {
    return { amount: 500, error: null };
  } else if (targetMultiplier > 1.0 && targetMultiplier <= 5.0) {
    const amount = 500 + ((targetMultiplier - 1.0) / 4.0) * (25000 - 500);
    return { amount: parseFloat(amount.toFixed(2)), error: null };
  } else {
    return { amount: 25000, error: "Maximum multiplier is 5.0x (requires $25,000+)" };
  }
}

// Legion Presale Multiplier Calculator
export function calculateLegionMultiplier(amount) {
  if (amount < 1) {
    return { multiplier: 0, tier: "Below $1" };
  } else if (amount >= 1 && amount <= 100) {
    return { multiplier: 1.0, tier: "$1 to $100 - Base 1.0x" };
  } else if (amount > 100 && amount <= 10000) {
    const multiplier = 1.0 + ((amount - 100) / (10000 - 100)) * 9.0;
    return { 
      multiplier: parseFloat(multiplier.toFixed(1)), 
      tier: "$100 to $10,000 - Linear scaling from 1.0x to 10.0x" 
    };
  } else {
    return { multiplier: 10.0, tier: "Above $10,000 - Capped at 10.0x" };
  }
}

// Reverse calculator for Legion
export function reverseLegionMultiplier(targetMultiplier) {
  if (targetMultiplier < 1.0) {
    return { amount: 0, error: "Multiplier cannot be less than 1.0x" };
  } else if (targetMultiplier === 1.0) {
    return { amount: 100, error: null };
  } else if (targetMultiplier > 1.0 && targetMultiplier <= 10.0) {
    const amount = 100 + ((targetMultiplier - 1.0) / 9.0) * (10000 - 100);
    return { amount: parseFloat(amount.toFixed(2)), error: null };
  } else {
    return { amount: 10000, error: "Maximum multiplier is 10.0x (requires $10,000+)" };
  }
}

// Referrals Capital Multiplier Calculator
export function calculateReferralsMultiplier(amount) {
  if (amount < 1000) {
    return { multiplier: 0, tier: "Below $1,000 - No multiplier" };
  } else if (amount >= 1000 && amount <= 10000) {
    const multiplier = 1.0 + ((amount - 1000) / (10000 - 1000)) * 3.0;
    return { 
      multiplier: parseFloat(multiplier.toFixed(1)), 
      tier: "$1,000 to $10,000 - Linear scaling from 1.0x to 4.0x" 
    };
  } else if (amount > 10000 && amount <= 25000) {
    const multiplier = 4.0 + ((amount - 10000) / (25000 - 10000)) * 2.0;
    return { 
      multiplier: parseFloat(multiplier.toFixed(1)), 
      tier: "$10,000 to $25,000 - Linear scaling from 4.0x to 6.0x" 
    };
  } else if (amount > 25000 && amount <= 50000) {
    const multiplier = 6.0 + ((amount - 25000) / (50000 - 25000)) * 2.0;
    return { 
      multiplier: parseFloat(multiplier.toFixed(1)), 
      tier: "$25,000 to $50,000 - Linear scaling from 6.0x to 8.0x" 
    };
  } else if (amount > 50000 && amount <= 100000) {
    const multiplier = 8.0 + ((amount - 50000) / (100000 - 50000)) * 2.0;
    return { 
      multiplier: parseFloat(multiplier.toFixed(1)), 
      tier: "$50,000 to $100,000 - Linear scaling from 8.0x to 10.0x" 
    };
  } else {
    return { multiplier: 10.0, tier: "Above $100,000 - Capped at 10.0x" };
  }
}

// Reverse calculator for Referrals
export function reverseReferralsMultiplier(targetMultiplier) {
  if (targetMultiplier < 1.0) {
    return { amount: 0, error: "Multiplier cannot be less than 1.0x" };
  } else if (targetMultiplier >= 1.0 && targetMultiplier <= 4.0) {
    const amount = 1000 + ((targetMultiplier - 1.0) / 3.0) * (10000 - 1000);
    return { amount: parseFloat(amount.toFixed(2)), error: null };
  } else if (targetMultiplier > 4.0 && targetMultiplier <= 6.0) {
    const amount = 10000 + ((targetMultiplier - 4.0) / 2.0) * (25000 - 10000);
    return { amount: parseFloat(amount.toFixed(2)), error: null };
  } else if (targetMultiplier > 6.0 && targetMultiplier <= 8.0) {
    const amount = 25000 + ((targetMultiplier - 6.0) / 2.0) * (50000 - 25000);
    return { amount: parseFloat(amount.toFixed(2)), error: null };
  } else if (targetMultiplier > 8.0 && targetMultiplier <= 10.0) {
    const amount = 50000 + ((targetMultiplier - 8.0) / 2.0) * (100000 - 50000);
    return { amount: parseFloat(amount.toFixed(2)), error: null };
  } else {
    return { amount: 100000, error: "Maximum multiplier is 10.0x (requires $100,000+)" };
  }
}

// Utility function to format currency
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}


