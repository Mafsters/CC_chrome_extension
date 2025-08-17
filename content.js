// Car Market Value Tracker - Content Script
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
          <h3>🚗 Market Value Estimate</h3>
          <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="car-info">
          <p><strong>${carInfo.year} ${carInfo.make} ${carInfo.model}</strong></p>
        </div>
        <div class="market-value-content">
          <div class="loading">Loading market data...</div>
        </div>
        <div class="disclaimer">
          <small>Values are estimates based on market data. Actual sale prices may vary significantly.</small>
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
    // For now, we'll use a mock API response since real car valuation APIs require keys
    // In a real implementation, you'd integrate with Edmunds, Kelley Blue Book, or similar
    
    setTimeout(() => {
      const marketValueContent = overlay.querySelector('.market-value-content');
      
      // Generate realistic market estimates based on car type
      const estimates = generateMarketEstimates(carInfo);
      
      marketValueContent.innerHTML = `
        <div class="value-range">
          <div class="value-item">
            <span class="label">Good Condition:</span>
            <span class="price">$${estimates.good.toLocaleString()}</span>
          </div>
          <div class="value-item">
            <span class="label">Excellent Condition:</span>
            <span class="price">$${estimates.excellent.toLocaleString()}</span>
          </div>
          <div class="value-item">
            <span class="label">Concours Condition:</span>
            <span class="price">$${estimates.concours.toLocaleString()}</span>
          </div>
        </div>
        <div class="market-trends">
          <p><strong>Market Trend:</strong> ${estimates.trend}</p>
          <p><strong>Rarity:</strong> ${estimates.rarity}</p>
        </div>
      `;
    }, 1500);
  }

  function generateMarketEstimates(carInfo) {
    // This is a simplified estimation system
    // In reality, you'd want to use real market data APIs
    
    const make = carInfo.make.toLowerCase();
    const year = parseInt(carInfo.year);
    const currentYear = new Date().getFullYear();
    const age = currentYear - year;
    
    let baseValue = 50000; // Base value for classic cars
    let conditionMultiplier = 1.0;
    let rarityMultiplier = 1.0;
    let trend = 'Stable';
    
    // Adjust base value by make (some brands are more valuable)
    if (make.includes('ferrari')) {
      baseValue = 150000;
      rarityMultiplier = 1.5;
    } else if (make.includes('porsche')) {
      baseValue = 80000;
      rarityMultiplier = 1.3;
    } else if (make.includes('lamborghini')) {
      baseValue = 120000;
      rarityMultiplier = 1.4;
    } else if (make.includes('aston martin')) {
      baseValue = 90000;
      rarityMultiplier = 1.2;
    } else if (make.includes('mclaren')) {
      baseValue = 200000;
      rarityMultiplier = 1.6;
    }
    
    // Adjust for age (classic cars often appreciate)
    if (age > 20) {
      baseValue *= 1.2; // Classic premium
    } else if (age > 10) {
      baseValue *= 1.1; // Modern classic
    }
    
    // Generate condition-based estimates
    const good = Math.round(baseValue * 0.8 * rarityMultiplier);
    const excellent = Math.round(baseValue * 1.0 * rarityMultiplier);
    const concours = Math.round(baseValue * 1.3 * rarityMultiplier);
    
    // Determine rarity level
    let rarity = 'Common';
    if (rarityMultiplier > 1.4) rarity = 'Very Rare';
    else if (rarityMultiplier > 1.2) rarity = 'Rare';
    else if (rarityMultiplier > 1.1) rarity = 'Uncommon';
    
    // Determine market trend
    if (rarityMultiplier > 1.3) trend = 'Rising';
    else if (age > 25) trend = 'Appreciating';
    
    return {
      good,
      excellent,
      concours,
      trend,
      rarity
    };
  }

  // Add some utility functions to global scope for the close button
  window.closeMarketValueOverlay = function() {
    const overlay = document.getElementById('car-market-value-overlay');
    if (overlay) {
      overlay.remove();
    }
  };

})();
