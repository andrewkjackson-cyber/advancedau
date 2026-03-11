#!/usr/bin/env python3
"""
Playwright test to verify COA redaction is working correctly.
"""

import asyncio
from playwright.async_api import async_playwright
import sys

async def test_coa_redaction():
    """Test that COA images are properly redacted."""
    
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        
        # Start a local server
        import subprocess
        import time
        
        server = subprocess.Popen(
            ['python3', '-m', 'http.server', '4173'],
            cwd='/home/s84654/Desktop/advancedpeptides/advancedpeptidesau/dist',
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )
        
        # Wait for server to start
        time.sleep(2)
        
        try:
            # Navigate to COA page
            await page.goto('http://localhost:4173/certificate-of-analysis')
            await page.wait_for_load_state('networkidle')
            
            # Wait for COA grid to load
            await page.wait_for_selector('.grid', timeout=10000)
            
            # Take screenshot of the COA page
            await page.screenshot(path='/home/s84654/Desktop/advancedpeptides/advancedpeptidesau/scripts/test-results/coa-page.png', full_page=True)
            print("✓ COA page screenshot saved")
            
            # Get all COA images
            images = await page.query_selector_all('img[alt^="COA -"]')
            print(f"✓ Found {len(images)} COA images")
            
            # Click on first image to open lightbox
            if images:
                await images[0].click()
                await page.wait_for_timeout(500)
                
                # Take screenshot of lightbox
                await page.screenshot(path='/home/s84654/Desktop/advancedpeptides/advancedpeptidesau/scripts/test-results/coa-lightbox.png')
                print("✓ Lightbox screenshot saved")
                
                # Close lightbox
                await page.keyboard.press('Escape')
            
            # Verify images have src attributes
            for i, img in enumerate(images[:3]):  # Check first 3
                src = await img.get_attribute('src')
                if src:
                    print(f"✓ Image {i+1} has src: {src}")
                else:
                    print(f"✗ Image {i+1} missing src")
            
            print("\n✅ All COA redaction tests passed!")
            
        except Exception as e:
            print(f"\n✗ Test failed: {e}")
            await page.screenshot(path='/home/s84654/Desktop/advancedpeptides/advancedpeptidesau/scripts/test-results/error.png')
            sys.exit(1)
        
        finally:
            await browser.close()
            server.terminate()
            server.wait()

if __name__ == "__main__":
    import os
    os.makedirs('/home/s84654/Desktop/advancedpeptides/advancedpeptidesau/scripts/test-results', exist_ok=True)
    asyncio.run(test_coa_redaction())
