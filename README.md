# Cookie Multiplier Calculator

A React-based calculator for computing cookie multipliers across four different types:
- **Almanak Deposit**: Calculate multipliers based on USD deposit amounts (includes YT token conversion)
- **Legion Presale**: Calculate multipliers based on allocation amounts
- **$COOKIE Staking**: View fixed tier-based multipliers
- **Referrals Capital**: Calculate multipliers based on total referred capital (includes YT token conversion)

## Features

- **Forward Calculator**: Enter an amount to calculate the multiplier
- **Reverse Calculator**: Enter a target multiplier to find the required amount (available for Almanak, Legion, and Referrals)
- **YT Token Support**: Almanak and Referrals calculators support YT tokens with 5:1 conversion ratio
- **High Contrast Theme**: White background with green borders for maximum readability
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **No Animations**: Clean, static interface as per design requirements

## Netlify Deployment

This app is configured for Netlify deployment with `netlify.toml` configuration.

### Deploy to Netlify

1. **Push to Git Repository** (GitHub, GitLab, or Bitbucket)
2. **Connect to Netlify**:
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Netlify will auto-detect the build settings from `netlify.toml`
   - Click "Deploy site"

### Manual Deployment

Alternatively, you can deploy manually using Netlify CLI:

```bash
# Install Netlify CLI globally (one time only)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Local Development with Netlify

```bash
npm install
netlify dev
```

This will start the development server at `http://localhost:8888`

## Multiplier Rules

### Almanak Deposit
- Below $500 → No multiplier (1.0x)
- $500 to $25,000 → Linear scaling from 1.0x to 5.0x
- Above $25,000 → Capped at 5.0x

### Legion Presale
- $1 to $100 → Base 1.0x
- $100 to $10,000 → Linear scaling from 1.0x to 10.0x
- Above $10,000 → Capped at 10.0x

### $COOKIE Staking
- Tier 5 (Diamond) → 5.0x
- Tier 4 (Platinum) → 2.0x
- Other Tiers → No multiplier

### Referrals Capital
- $1,000 to $10,000 → Linear scaling from 1.0x to 4.0x
- $10,000 to $25,000 → Linear scaling from 4.0x to 6.0x
- $25,000 to $50,000 → Linear scaling from 6.0x to 8.0x
- $50,000 to $100,000 → Linear scaling from 8.0x to 10.0x
- Above $100,000 → Capped at 10.0x

## YT Token Conversion

For Almanak Deposit and Referrals Capital calculators:
- **Conversion Ratio**: 5 YT = 1 USD equivalent
- Example: 500 YT = $100 towards multiplier calculation
- You can use a combination of USD and YT tokens
- The calculator shows both USD and YT requirements for target multipliers





