# Collectibles Market Value Tracker - Chrome Extension

A Chrome extension that automatically displays real-time market values for cars on [collectingcars.com](https://collectingcars.com) and watches on [watchcollecting.com](https://watchcollecting.com).

## Features

- 🚗 **Car Detection**: Automatically detects car information from collectingcars.com listing pages
- ⌚ **Watch Detection**: Automatically detects watch information from watchcollecting.com listing pages
- 🔍 **Google Search Integration**: Direct links to Google search for real-time pricing data
- 📊 **Real Market Data**: No fake estimates - only real-time market information
- 🎨 **Clean Interface**: Non-intrusive overlay that appears in the top-right corner
- 📱 **Responsive Design**: Works on both desktop and mobile devices

## How It Works

1. **Site Detection**: The extension activates when you visit car or watch listing pages on supported sites
2. **Item Information Extraction**: Automatically extracts the item's details from the page content
3. **Google Search Integration**: Provides direct links to Google search for current market values
4. **Display**: Shows a clean overlay with Google search buttons for real-time data

## Supported Sites

### 🚗 **collectingcars.com**
- Classic and luxury cars
- Vintage automobiles
- Sports cars and supercars
- Collector vehicles

### ⌚ **watchcollecting.com**
- Luxury timepieces
- Vintage watches
- Limited edition pieces
- High-end brands (Rolex, Patek Philippe, Audemars Piguet, etc.)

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

### For Cars (collectingcars.com)
1. **Navigate** to any car listing on [collectingcars.com](https://collectingcars.com)
2. **Wait** for the page to fully load (the extension needs 2-3 seconds to analyze the content)
3. **Look** for the market value overlay in the top-right corner
4. **Click** the Google search button to get real-time pricing data

### For Watches (watchcollecting.com)
1. **Navigate** to any watch listing on [watchcollecting.com](https://watchcollecting.com)
2. **Wait** for the page to fully load
3. **Look** for the market value overlay in the top-right corner
4. **Click** the Google search button to get real-time pricing data

## Examples

### Car Example
When you visit a page like [https://collectingcars.com/for-sale/2003-ferrari-360-spider-3](https://collectingcars.com/for-sale/2003-ferrari-360-spider-3), the extension will:
1. Detect: 2003 Ferrari 360 Spider
2. Show Google search button for "2003 Ferrari 360 Spider price value"
3. Provide direct access to real-time market data

### Watch Example
When you visit a watch listing, the extension will:
1. Detect: Rolex Submariner (Ref: 126610LN)
2. Show Google search button for "Rolex Submariner 126610LN price value"
3. Provide direct access to current market prices

## Technical Details

### Files Structure
```
CC_chrome_extension/
├── manifest.json          # Extension configuration
├── content.js            # Main content script (supports cars & watches)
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

### Supported Watch Brands
The extension recognizes major luxury watch brands including:
- Rolex, Patek Philippe, Audemars Piguet
- Omega, Cartier, IWC, Jaeger-LeCoultre
- Vacheron Constantin, Breguet, A. Lange & Söhne
- Richard Mille, Hublot, Panerai
- And many more...

## Why Google Search Integration?

- **Real-time Data**: Always current market information
- **No Fake Estimates**: No outdated or inaccurate pricing
- **Comprehensive Results**: Access to auction results, dealer listings, and market analysis
- **AI Overview**: Google's AI often provides instant pricing summaries
- **User Control**: Users can research and validate prices themselves

## Limitations & Future Improvements

### Current Limitations
- Limited to collectingcars.com and watchcollecting.com domains
- Requires manual Google search for pricing data
- No automatic price extraction from search results

### Planned Improvements
- Integration with real watch valuation APIs
- Support for more collectibles sites
- Enhanced item detection using AI/ML
- Historical price tracking
- User customization options
- Export functionality

## Privacy & Security

- **No Data Collection**: The extension doesn't collect or store any personal information
- **Local Processing**: All item detection happens locally in your browser
- **No External Tracking**: No analytics or tracking scripts
- **Open Source**: Full transparency of what the extension does

## Troubleshooting

### Extension Not Working?
1. **Check URL**: Make sure you're on a supported site (collectingcars.com or watchcollecting.com)
2. **Wait for Load**: Give the page 3-5 seconds to fully load
3. **Check Console**: Open Developer Tools (F12) and look for any error messages
4. **Reload Extension**: Go to `chrome://extensions/` and reload the extension

### Item Not Detected?
- Check if the page has a clear title or heading
- Make sure the item brand/make is in our supported lists
- Try refreshing the page
- Check if any ad blockers are interfering

## Contributing

This is an open-source project! Feel free to:
- Report bugs or issues
- Suggest new features
- Submit pull requests
- Improve the item detection algorithm
- Add support for more collectibles websites

## License

This project is open source and available under the MIT License.

## Disclaimer

**Important**: This extension provides access to market data through Google search for educational and entertainment purposes only. The values are from external sources and should not be used for:
- Making purchase decisions
- Insurance purposes
- Investment decisions
- Legal or financial advice

Always consult with qualified professionals for accurate valuations and financial decisions.

---

**Happy Collecting! 🚗⌚✨**
