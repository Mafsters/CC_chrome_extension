// Collectibles Market Value Tracker - Content Script (Simplified)
(function() {
  'use strict';

  // Wait for page to load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // Wait a bit more for dynamic content to load
    setTimeout(() => {
      detectSiteAndExtractInfo();
    }, 2000);
  }

  function detectSiteAndExtractInfo() {
    const currentUrl = window.location.href;
    
    if (currentUrl.includes('collectingcars.com')) {
      extractCarInfo();
    } else if (currentUrl.includes('watchcollecting.com')) {
      extractWatchInfo();
    } else {
      console.log('Site not supported');
    }
  }

  function extractCarInfo() {
    try {
      // Extract car information from the page
      const carInfo = {
        type: 'car',
        make: '',
        model: '',
        year: '',
        title: ''
      };

      // Try to get the car title from the page
      const titleElement = document.querySelector('h1') || 
                          document.querySelector('.car-title') ||
                          document.querySelector('[class*="title"]');
      
      if (titleElement) {
        carInfo.title = titleElement.textContent.trim();
        
        // Parse the title to extract year, make, and model
        const titleText = carInfo.title;
        const yearMatch = titleText.match(/(\d{4})/);
        if (yearMatch) {
          carInfo.year = yearMatch[1];
        }

        // Extract make and model (this is a simplified approach)
        const words = titleText.split(' ');
        if (words.length >= 3) {
          // Skip the year and "for sale" or similar words
          let startIndex = 0;
          if (yearMatch) {
            startIndex = words.indexOf(yearMatch[1]) + 1;
          }
          
          // Common car makes to look for
          const commonMakes = ['Ferrari', 'Porsche', 'Lamborghini', 'Aston Martin', 'McLaren', 'Bugatti', 'Rolls-Royce', 'Bentley', 'Mercedes-Benz', 'BMW', 'Audi', 'Jaguar', 'Maserati', 'Alfa Romeo', 'Lotus', 'Morgan', 'Austin-Healey', 'Triumph', 'MG', 'Jensen', 'TVR', 'Noble', 'Caterham', 'Ariel', 'BAC', 'Ginetta', 'Radical', 'Ultima', 'Westfield', 'Donkervoort', 'KTM', 'Rimac', 'Koenigsegg', 'Pagani', 'Zenvo', 'W Motors', 'Arrinera', 'Venturi', 'De Tomaso', 'Iso', 'Bizzarrini', 'Intermeccanica', 'Vignale', 'Ghia', 'Pininfarina', 'Bertone', 'Italdesign', 'Zagato', 'Touring', 'Scaglietti', 'Carrozzeria', 'Frua', 'Michelotti', 'Vignale', 'Ghia', 'Pininfarina', 'Bertone', 'Italdesign', 'Zagato', 'Touring', 'Scaglietti', 'Carrozzeria', 'Frua', 'Michelotti'];
          
          for (let i = startIndex; i < words.length; i++) {
            if (commonMakes.includes(words[i])) {
              carInfo.make = words[i];
              // Get the next few words as the model
              const modelWords = words.slice(i + 1);
              carInfo.model = modelWords.join(' ').replace(/[^\w\s-]/g, '').trim();
              break;
            }
          }
        }
      }

      // If we couldn't extract from title, try other page elements
      if (!carInfo.make || !carInfo.model) {
        // Look for car details in the page content
        const pageText = document.body.textContent;
        
        // Try to find make and model in various formats
        const makeModelPatterns = [
          /(\d{4})\s+([A-Za-z\s-]+)\s+([A-Za-z\s-]+)/,
          /([A-Za-z\s-]+)\s+([A-Za-z\s-]+)\s+(\d{4})/,
          /([A-Za-z\s-]+)\s+([A-Za-z\s-]+)/
        ];

        for (const pattern of makeModelPatterns) {
          const match = pageText.match(pattern);
          if (match) {
            if (!carInfo.year && match[1] && /^\d{4}$/.test(match[1])) {
              carInfo.year = match[1];
              carInfo.make = match[2]?.trim();
              carInfo.model = match[3]?.trim();
            } else if (!carInfo.make && !carInfo.model) {
              carInfo.make = match[1]?.trim();
              carInfo.model = match[2]?.trim();
            }
            break;
          }
        }
      }

      // Clean up the extracted data
      if (carInfo.make && carInfo.make.includes(' ')) {
        const makeWords = carInfo.make.split(' ');
        if (makeWords.length > 2) {
          carInfo.make = makeWords.slice(0, 2).join(' ');
          carInfo.model = (makeWords.slice(2).join(' ') + ' ' + carInfo.model).trim();
        }
      }

      console.log('Extracted car info:', carInfo);

      if (carInfo.make && carInfo.model) {
        displayMarketValue(carInfo);
      } else {
        console.log('Could not extract sufficient car information');
      }

    } catch (error) {
      console.error('Error extracting car info:', error);
    }
  }

  function extractWatchInfo() {
    try {
      // Extract watch information from the page
      const watchInfo = {
        type: 'watch',
        brand: '',
        model: '',
        reference: '',
        title: ''
      };

      // Target the specific HTML structure provided by the user
      const productTitleElement = document.querySelector('h1.product-title');
      const productSubtitleElement = document.querySelector('.product-subtitle');
      const referenceNumberElement = document.querySelector('h5.reference-number');
      
      console.log('Found elements:', {
        productTitle: productTitleElement?.textContent?.trim(),
        productSubtitle: productSubtitleElement?.textContent?.trim(),
        referenceNumber: referenceNumberElement?.textContent?.trim()
      });

      // Extract from product title (main watch name)
      if (productTitleElement) {
        watchInfo.title = productTitleElement.textContent.trim();
        
        // Parse the title to extract brand and model
        const titleText = watchInfo.title;
        
        // Common watch brands to look for
        const commonBrands = ['Rolex', 'Patek Philippe', 'Audemars Piguet', 'Omega', 'Cartier', 'IWC', 'Jaeger-LeCoultre', 'Vacheron Constantin', 'Breguet', 'A. Lange & Söhne', 'F.P. Journe', 'Richard Mille', 'Hublot', 'Panerai', 'TAG Heuer', 'Breitling', 'Tudor', 'Grand Seiko', 'Seiko', 'Casio', 'Swatch', 'Longines', 'Tissot', 'Hamilton', 'Mido', 'Oris', 'Nomos', 'Glashütte Original', 'Blancpain', 'Piaget', 'Chopard', 'Bvlgari', 'Hermès', 'Louis Vuitton', 'Girard-Perregaux', 'Ulysse Nardin', 'Zenith', 'Montblanc', 'Bell & Ross', 'MB&F', 'Urwerk', 'De Bethune', 'Ressence', 'Grönefeld', 'Kari Voutilainen', 'Philippe Dufour', 'Roger Smith', 'George Daniels'];
        
        const words = titleText.split(' ');
        
        for (let i = 0; i < words.length; i++) {
          if (commonBrands.includes(words[i])) {
            watchInfo.brand = words[i];
            // Get the next few words as the model
            const modelWords = words.slice(i + 1);
            watchInfo.model = modelWords.join(' ').replace(/[^\w\s-]/g, '').trim();
            break;
          }
        }
      }

      // Extract reference number if available
      if (referenceNumberElement) {
        const referenceText = referenceNumberElement.textContent.trim();
        // Look for reference numbers (usually alphanumeric codes)
        const referenceMatch = referenceText.match(/([A-Z]{1,3}\d{3,6}[A-Z]?)/);
        if (referenceMatch) {
          watchInfo.reference = referenceMatch[1];
        }
      }

      // If we still don't have brand/model, try product subtitle
      if ((!watchInfo.brand || !watchInfo.model) && productSubtitleElement) {
        const subtitleText = productSubtitleElement.textContent.trim();
        
        // Try to find brand and model in subtitle
        const commonBrands = ['Rolex', 'Patek Philippe', 'Audemars Piguet', 'Omega', 'Cartier', 'IWC', 'Jaeger-LeCoultre', 'Vacheron Constantin', 'Breguet', 'A. Lange & Söhne', 'F.P. Journe', 'Richard Mille', 'Hublot', 'Panerai', 'TAG Heuer', 'Breitling', 'Tudor', 'Grand Seiko', 'Seiko', 'Casio', 'Swatch', 'Longines', 'Tissot', 'Hamilton', 'Mido', 'Oris', 'Nomos', 'Glashütte Original', 'Blancpain', 'Piaget', 'Chopard', 'Bvlgari', 'Hermès', 'Louis Vuitton', 'Girard-Perregaux', 'Ulysse Nardin', 'Zenith', 'Montblanc', 'Bell & Ross', 'MB&F', 'Urwerk', 'De Bethune', 'Ressence', 'Grönefeld', 'Kari Voutilainen', 'Philippe Dufour', 'Roger Smith', 'George Daniels'];
        
        const words = subtitleText.split(' ');
        
        for (let i = 0; i < words.length; i++) {
          if (commonBrands.includes(words[i])) {
            if (!watchInfo.brand) {
              watchInfo.brand = words[i];
            }
            // Get the next few words as the model
            const modelWords = words.slice(i + 1);
            if (!watchInfo.model) {
              watchInfo.model = modelWords.join(' ').replace(/[^\w\s-]/g, '').trim();
            }
            break;
          }
        }
      }

      // Final fallback: try to find any text that looks like a watch brand
      if (!watchInfo.brand || !watchInfo.model) {
        // Look in the entire product title area for watch-related content
        const productArea = document.querySelector('.product-title, .product-subtitle, .reference-number');
        if (productArea) {
          const areaText = productArea.textContent;
          
          // Look for any watch brand mentions
          const commonBrands = ['Rolex', 'Patek Philippe', 'Audemars Piguet', 'Omega', 'Cartier', 'IWC', 'Jaeger-LeCoultre', 'Vacheron Constantin', 'Breguet', 'A. Lange & Söhne', 'F.P. Journe', 'Richard Mille', 'Hublot', 'Panerai', 'TAG Heuer', 'Breitling', 'Tudor', 'Grand Seiko', 'Seiko', 'Casio', 'Swatch', 'Longines', 'Tissot', 'Hamilton', 'Mido', 'Oris', 'Nomos', 'Glashütte Original', 'Blancpain', 'Piaget', 'Chopard', 'Bvlgari', 'Hermès', 'Louis Vuitton', 'Girard-Perregaux', 'Ulysse Nardin', 'Zenith', 'Montblanc', 'Bell & Ross', 'MB&F', 'Urwerk', 'De Bethune', 'Ressence', 'Grönefeld', 'Kari Voutilainen', 'Philippe Dufour', 'Roger Smith', 'George Daniels'];
          
          for (const brand of commonBrands) {
            if (areaText.includes(brand)) {
              if (!watchInfo.brand) {
                watchInfo.brand = brand;
              }
              // Try to extract model from surrounding text
              const brandIndex = areaText.indexOf(brand);
              const afterBrand = areaText.substring(brandIndex + brand.length);
              const words = afterBrand.split(' ').filter(word => word.trim().length > 0);
              if (words.length > 0 && !watchInfo.model) {
                watchInfo.model = words.slice(0, 3).join(' ').trim();
              }
              break;
            }
          }
        }
      }

      console.log('Final extracted watch info:', watchInfo);

      if (watchInfo.brand && watchInfo.model) {
        displayMarketValue(watchInfo);
      } else {
        console.log('Could not extract sufficient watch information');
        // Show a helpful message instead of broken data
        displayWatchExtractionError();
      }

    } catch (error) {
      console.error('Error extracting watch info:', error);
      displayWatchExtractionError();
    }
  }

  function displayWatchExtractionError() {
    // Remove existing overlay if present
    const existingOverlay = document.getElementById('car-market-value-overlay');
    if (existingOverlay) {
      existingOverlay.remove();
    }

    // Create overlay with error message
    const overlay = document.createElement('div');
    overlay.id = 'car-market-value-overlay';
    overlay.innerHTML = `
      <div class="market-value-container">
        <div class="market-value-header">
          <h3>⌚ Watch Value Tracker</h3>
          <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="car-info">
          <p><strong>Manual Search Required</strong></p>
        </div>
        <div class="market-value-content">
          <div class="google-search-section">
            <div class="search-header">🔍 <strong>Get Real-Time Pricing</strong></div>
            <p>We couldn't automatically detect the watch details. Please search manually:</p>
            <a href="https://www.google.com/search?q=watch+price+value" target="_blank" class="google-search-btn">
              🔍 Search Google for Watch Values
            </a>
            <div class="search-tip">
              <small>💡 Tip: Include the brand, model, and reference number for best results!</small>
            </div>
          </div>
        </div>
      </div>
    `;

    // Position the overlay
    overlay.style.position = 'fixed';
    overlay.style.top = '20px';
    overlay.style.right = '20px';
    overlay.style.zIndex = '10000';
    overlay.style.maxWidth = '350px';

    document.body.appendChild(overlay);
  }

  function displayMarketValue(itemInfo) {
    // Remove existing overlay if present
    const existingOverlay = document.getElementById('car-market-value-overlay');
    if (existingOverlay) {
      existingOverlay.remove();
    }

    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'car-market-value-overlay';
    
    const icon = itemInfo.type === 'car' ? '🚗' : '⌚';
    const title = itemInfo.type === 'car' ? 'Get Real-Time Car Values' : 'Get Real-Time Watch Values';
    
    overlay.innerHTML = `
      <div class="market-value-container">
        <div class="market-value-header">
          <h3>${icon} ${title}</h3>
          <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="car-info">
          <p><strong>${formatItemDisplay(itemInfo)}</strong></p>
        </div>
        <div class="market-value-content">
          <div class="loading">Loading market data...</div>
        </div>
      </div>
    `;

    // Position the overlay
    overlay.style.position = 'fixed';
    overlay.style.top = '20px';
    overlay.style.right = '20px';
    overlay.style.zIndex = '10000';
    overlay.style.maxWidth = '350px';

    document.body.appendChild(overlay);

    // Fetch market data
    fetchMarketData(itemInfo, overlay);
  }

  function formatItemDisplay(itemInfo) {
    if (itemInfo.type === 'car') {
      return `${itemInfo.year} ${itemInfo.make} ${itemInfo.model}`;
    } else if (itemInfo.type === 'watch') {
      let display = `${itemInfo.brand} ${itemInfo.model}`;
      if (itemInfo.reference) {
        display += ` (Ref: ${itemInfo.reference})`;
      }
      return display;
    }
    return '';
  }

  function fetchMarketData(itemInfo, overlay) {
    // Create a direct Google search link for real-time pricing data
    let searchQuery = '';
    
    if (itemInfo.type === 'car') {
      searchQuery = `${itemInfo.year} ${itemInfo.make} ${itemInfo.model} price value`;
    } else if (itemInfo.type === 'watch') {
      searchQuery = `${itemInfo.brand} ${itemInfo.model}`;
      if (itemInfo.reference) {
        searchQuery += ` ${itemInfo.reference}`;
      }
      searchQuery += ` price value`;
    }
    
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
    
    // Show only the Google search section
    const marketValueContent = overlay.querySelector('.market-value-content');
    
    const itemType = itemInfo.type === 'car' ? 'car' : 'watch';
    const searchButtonText = itemInfo.type === 'car' 
      ? `🔍 Search Google for "${itemInfo.year} ${itemInfo.make} ${itemInfo.model} price value"`
      : `🔍 Search Google for "${itemInfo.brand} ${itemInfo.model} price value"`;
    
    marketValueContent.innerHTML = `
      <div class="google-search-section">
        <div class="search-header">🔍 <strong>Get Real-Time Pricing</strong></div>
        <p>Click below to search Google for current market values:</p>
        <a href="${googleSearchUrl}" target="_blank" class="google-search-btn">
          ${searchButtonText}
        </a>
        <div class="search-tip">
          <small>💡 Tip: Look for Google's AI Overview section for instant pricing data!</small>
        </div>
        <div class="search-info">
          <p><strong>Why Google Search?</strong></p>
          <ul>
            <li>✅ Real-time market data</li>
            <li>✅ Current auction results</li>
            <li>✅ Recent sales prices</li>
            <li>✅ Market trends & analysis</li>
            <li>✅ No outdated estimates</li>
          </ul>
        </div>
      </div>
    `;
  }

  // Add some utility functions to global scope for the close button
  window.closeMarketValueOverlay = function() {
    const overlay = document.getElementById('car-market-value-overlay');
    if (overlay) {
      overlay.remove();
    }
  };

})();
