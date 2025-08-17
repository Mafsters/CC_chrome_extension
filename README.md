# Car Market Value Tracker - Chrome Extension

A Chrome extension that automatically displays estimated market values for cars when browsing [collectingcars.com](https://collectingcars.com).

## Features

- 🚗 **Automatic Detection**: Automatically detects car information from collectingcars.com listing pages
- 💰 **Market Value Estimates**: Provides estimated values for different condition levels (Good, Excellent, Concours)
- 📊 **Market Analysis**: Shows rarity levels and market trends
- 🎨 **Clean Interface**: Non-intrusive overlay that appears in the top-right corner
- 📱 **Responsive Design**: Works on both desktop and mobile devices

## How It Works

1. **Page Detection**: The extension activates when you visit any car listing page on collectingcars.com
2. **Car Information Extraction**: Automatically extracts the car's make, model, and year from the page content
3. **Market Value Calculation**: Generates realistic market estimates based on:
   - Car make and model
   - Year and age
   - Brand rarity and desirability
   - Market trends
4. **Display**: Shows a clean overlay with value estimates and market insights

## Installation

### Method 1: Load Unpacked Extension (Recommended for Development)

1. **Download/Clone** this repository to your computer
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable Developer Mode** by toggling the switch in the top-right corner
4. **Click "Load unpacked"** and select the folder containing this extension
5. **Pin the extension** to your toolbar for easy access

### Method 2: Create Icon Files

Before loading the extension, you'll need to create actual PNG icon files:

- `icons/icon16.png` (16x16 pixels)
- `icons/icon48.png` (48x48 pixels)  
- `icons/icon128.png` (128x128 pixels)

You can use any image editing software or online icon generators to create these.

## Usage

1. **Navigate** to any car listing on [collectingcars.com](https://collectingcars.com)
2. **Wait** for the page to fully load (the extension needs 2-3 seconds to analyze the content)
3. **Look** for the market value overlay in the top-right corner
4. **Review** the estimated values for different condition levels
5. **Close** the overlay using the × button when done

## Example

When you visit a page like [https://collectingcars.com/for-sale/2003-ferrari-360-spider-3](https://collectingcars.com/for-sale/2003-ferrari-360-spider-3), the extension will:

1. Detect: 2003 Ferrari 360 Spider
2. Calculate market values based on Ferrari's premium status and the 360 Spider's desirability
3. Display estimates like:
   - Good Condition: $120,000
   - Excellent Condition: $150,000  
   - Concours Condition: $195,000
   - Market Trend: Rising
   - Rarity: Very Rare

## Technical Details

### Files Structure
```
CC_chrome_extension/
├── manifest.json          # Extension configuration
├── content.js            # Main content script
├── styles.css            # Overlay styling
├── popup.html            # Extension popup
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # This file
```

### Supported Car Makes
The extension recognizes many luxury and classic car brands including:
- Ferrari, Porsche, Lamborghini
- Aston Martin, McLaren, Bugatti
- Rolls-Royce, Bentley, Mercedes-Benz
- BMW, Audi, Jaguar, Maserati
- And many more...

### Market Value Algorithm
The extension uses a simplified algorithm that considers:
- **Base Value**: Different for each brand (Ferrari: $150k, Porsche: $80k, etc.)
- **Age Factor**: Classic cars (20+ years) get appreciation bonuses
- **Rarity Multiplier**: Rare brands get higher multipliers
- **Condition Levels**: Good (80%), Excellent (100%), Concours (130%)

## Limitations & Future Improvements

### Current Limitations
- Uses estimated market values rather than real-time data
- Limited to collectingcars.com domain
- Basic car detection algorithm

### Planned Improvements
- Integration with real car valuation APIs (Edmunds, Kelley Blue Book)
- Support for more car websites
- Enhanced car detection using AI/ML
- Historical price tracking
- User customization options
- Export functionality

## Privacy & Security

- **No Data Collection**: The extension doesn't collect or store any personal information
- **Local Processing**: All car detection and value calculation happens locally in your browser
- **No External Tracking**: No analytics or tracking scripts
- **Open Source**: Full transparency of what the extension does

## Troubleshooting

### Extension Not Working?
1. **Check URL**: Make sure you're on a collectingcars.com car listing page
2. **Wait for Load**: Give the page 3-5 seconds to fully load
3. **Check Console**: Open Developer Tools (F12) and look for any error messages
4. **Reload Extension**: Go to `chrome://extensions/` and reload the extension

### Values Seem Incorrect?
- The extension provides estimates, not exact market values
- Real car values depend on many factors: mileage, history, modifications, etc.
- Always consult professional appraisers for accurate valuations

### Overlay Not Visible?
- Check if the extension is enabled in `chrome://extensions/`
- Try refreshing the page
- Check if any ad blockers are interfering

## Contributing

This is an open-source project! Feel free to:
- Report bugs or issues
- Suggest new features
- Submit pull requests
- Improve the car detection algorithm
- Add support for more car websites

## License

This project is open source and available under the MIT License.

## Disclaimer

**Important**: This extension provides estimated market values for educational and entertainment purposes only. The values are approximations and should not be used for:
- Making purchase decisions
- Insurance purposes
- Investment decisions
- Legal or financial advice

Always consult with qualified professionals for accurate car valuations and financial decisions.

---

**Happy Car Browsing! 🚗💨**
