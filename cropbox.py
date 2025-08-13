from PIL import Image
import os

try:
    # Load the original image
    input_image_path = r"C:\Users\WEAVERSMIND\Desktop\lineup-native\assets\images\logo.png"
    img = Image.open(input_image_path)
    
    # Get image dimensions
    width, height = img.size
    
    # Define crop box (0, 350, width, height - 350)
    crop_box_400 = (0, 350, width, height - 350)
    cropped_img_400 = img.crop(crop_box_400)

    # Save the new cropped image
    cropped_image_path_400 = r"C:\Users\WEAVERSMIND\Desktop\lineup-native\assets\images\logo.png"
    cropped_img_400.save(cropped_image_path_400)
    
    print("Image successfully cropped and saved!")

except FileNotFoundError:
    print("Error: Could not find the input image file.")
except Exception as e:
    print(f"An error occurred: {str(e)}") 