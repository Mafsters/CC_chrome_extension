// Car Market Value Tracker - Content Script (Simplified)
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
      extractCarInfo();
    }, 2000);
  }

  function extractCarInfo() {
    try {
      // Extract car information from the page
      const carInfo = {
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

  function displayMarketValue(carInfo) {
    // Remove existing overlay if present
    const existingOverlay = document.getElementById('car-market-value-overlay');
    if (existingOverlay) {
      existingOverlay.remove();
    }

    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'car-market-value-overlay';
    overlay.innerHTML = `
      <div class="market-value-container">
        <div class="market-value-header">
          <h3>🚗 Get Real-Time Car Values</h3>
          <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="car-info">
          <p><strong>${carInfo.year} ${carInfo.make} ${carInfo.model}</strong></p>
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
    fetchMarketData(carInfo, overlay);
  }

  function fetchMarketData(carInfo, overlay) {
    // Create a direct Google search link for real-time pricing data
    const searchQuery = `${carInfo.year} ${carInfo.make} ${carInfo.model} price value`;
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
    
    // Show only the Google search section
    const marketValueContent = overlay.querySelector('.market-value-content');
    
    marketValueContent.innerHTML = `
      <div class="google-search-section">
        <div class="search-header">🔍 <strong>Get Real-Time Pricing</strong></div>
        <p>Click below to search Google for current market values:</p>
        <a href="${googleSearchUrl}" target="_blank" class="google-search-btn">
          🔍 Search Google for "${carInfo.year} ${carInfo.make} ${carInfo.model} price value"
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
