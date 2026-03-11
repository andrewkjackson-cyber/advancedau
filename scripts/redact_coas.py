#!/usr/bin/env python3
"""
Redact COA images by adding black bars over Client and Manufacturer fields.
"""

from PIL import Image, ImageDraw
import os
import sys

# Paths
COA_DIR = "/home/s84654/Desktop/advancedpeptides/advancedpeptidesau/public/images/coa"

# Redaction areas (relative coordinates)
# Janoshik layout: Client → Sample → Manufacturer → Batch
REDACTIONS = [
    {"name": "Client", "top": 0.228, "height": 0.020, "left": 0.23, "width": 0.60},      # Client value (cover value not label)
    {"name": "Manufacturer", "top": 0.285, "height": 0.020, "left": 0.23, "width": 0.60}, # Manufacturer value
]

def redact_image(image_path, output_path=None):
    """Add redaction bars to a COA image."""
    img = Image.open(image_path)
    width, height = img.size
    
    # Create a drawing context
    draw = ImageDraw.Draw(img)
    
    # Add redaction bars
    for redaction in REDACTIONS:
        top_px = int(height * redaction["top"])
        bar_height = int(height * redaction["height"])
        left_px = int(width * redaction.get("left", 0))
        bar_width = int(width * redaction.get("width", 1.0))
        # Partial width redaction bar (just the value field)
        draw.rectangle([left_px, top_px, left_px + bar_width, top_px + bar_height], fill="black")
    
    # Save the redacted image
    if output_path:
        img.save(output_path)
    else:
        img.save(image_path)
    
    print(f"✓ Redacted: {os.path.basename(image_path)}")
    return img

def process_all_coas():
    """Process all COA images in the directory."""
    if not os.path.exists(COA_DIR):
        print(f"Error: Directory not found: {COA_DIR}")
        sys.exit(1)
    
    files = [f for f in os.listdir(COA_DIR) if f.endswith('.png')]
    
    if not files:
        print("No PNG files found in COA directory")
        sys.exit(1)
    
    print(f"Processing {len(files)} COA images...\n")
    
    for filename in sorted(files):
        filepath = os.path.join(COA_DIR, filename)
        try:
            redact_image(filepath)
        except Exception as e:
            print(f"✗ Error processing {filename}: {e}")
    
    print(f"\n✅ Redaction complete! {len(files)} images processed.")

if __name__ == "__main__":
    process_all_coas()
