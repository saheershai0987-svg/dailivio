#!/usr/bin/env python3
"""Convert PDF to PNG"""
try:
    from pdf2image import convert_from_path
    from PIL import Image
    import os
    
    pdf_path = r"c:\Users\Saheer\Downloads\dailivio\Dailivio Logo Green_260119_160856.pdf"
    output_path = r"c:\Users\Saheer\Downloads\dailivio\assets\images\logo.png"
    
    # Convert PDF to images
    images = convert_from_path(pdf_path, dpi=300)
    
    # Save first page as PNG
    if images:
        images[0].save(output_path, 'PNG')
        print(f"Successfully converted to {output_path}")
    else:
        print("Failed to convert PDF")
except ImportError:
    print("Required packages not found. Installing...")
    import subprocess
    subprocess.check_call(['pip', 'install', 'pdf2image', 'pillow', 'poppler-utils'])
    print("Please run the script again")
except Exception as e:
    print(f"Error: {e}")
