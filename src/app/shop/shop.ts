import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';


@Component({
  selector: 'app-shop',
  imports: [RouterModule],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class Shop {

  Products = [
    {
  "data": {
    "items": [
      {
        "id": 36,
        "stock": 29,
        "name": "Netgear Nighthawk RS700S Wi-Fi 7",
        "brand": "Netgear",
        "model": "RS700S",
        "price": 1499,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/93/e1/a7/32/3e/v1_E10/E10HJFP4.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=069172b9bfba8175d5b57463c0496e73c867cd44973c036d51fe51af61bbc9ed",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-28T10:00:00",
        "canDelete": false,
        "category": {
          "id": 8,
          "name": "Networking",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/27/a0/fb/3c/29/v1_E10/E1027V0A.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=2755af9579fef31cb52c335754828295324c51cb8dfa2dd5dc581587800a539c",
          "description": "Routers, switches, and mesh Wi-Fi systems",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 35,
        "stock": 59,
        "name": "TP-Link Deco XE75 Pro Mesh (3-Pack)",
        "brand": "TP-Link",
        "model": "Deco-XE75-Pro-3PK",
        "price": 1249,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/a0/e1/9a/4e/ca/v1_E11/E11G5K7.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=c07d9b4232967bfd69f020cc397d70e5a2f0447d8c8ecabee3f0fcb9e218424d",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-27T10:00:00",
        "canDelete": false,
        "category": {
          "id": 8,
          "name": "Networking",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/27/a0/fb/3c/29/v1_E10/E1027V0A.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=2755af9579fef31cb52c335754828295324c51cb8dfa2dd5dc581587800a539c",
          "description": "Routers, switches, and mesh Wi-Fi systems",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 34,
        "stock": 51,
        "name": "TP-Link Archer AXE300 Wi-Fi 6E",
        "brand": "TP-Link",
        "model": "Archer-AXE300",
        "price": 749,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d1/1f/fd/b0/83/v1_E10/E10ITRDA.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=5d03bf84ab8a1488660ecd7d99315341b1d60dd6074aad97be558d361ad3f1ab",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-26T10:00:00",
        "canDelete": false,
        "category": {
          "id": 8,
          "name": "Networking",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/27/a0/fb/3c/29/v1_E10/E1027V0A.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=2755af9579fef31cb52c335754828295324c51cb8dfa2dd5dc581587800a539c",
          "description": "Routers, switches, and mesh Wi-Fi systems",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 33,
        "stock": 68,
        "name": "ASUS ROG Rapture GT-BE98 Wi-Fi 7",
        "brand": "ASUS",
        "model": "GT-BE98",
        "price": 1899,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/6e/90/b1/dd/ef/v1_E10/E1077KF1.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=20d9a7650219eb5e2dcab185877456884d74f90a1a7e5d81612f4248a1404e5b",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-25T10:00:00",
        "canDelete": false,
        "category": {
          "id": 8,
          "name": "Networking",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/27/a0/fb/3c/29/v1_E10/E1027V0A.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=2755af9579fef31cb52c335754828295324c51cb8dfa2dd5dc581587800a539c",
          "description": "Routers, switches, and mesh Wi-Fi systems",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 39,
        "stock": 7,
        "name": "Crucial T700 2TB PCIe 5.0 NVMe SSD",
        "brand": "Crucial",
        "model": "CT2000T700SSD5",
        "price": 699,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/90/c9/f7/4e/de/v1_E10/E10AJL9A.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=2441954ae67c8787d5e87a0828ddbda31dfe779d1f08576a62909d9cf62ca5d8",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-24T10:00:00",
        "canDelete": false,
        "category": {
          "id": 7,
          "name": "Storage",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4b/37/2f/8f/f9/v1_E10/E10AB4DL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=cf1e0760bd8f3907807b67f14cd1284d7f1eefb45072f3392fbc361c7ff2e4dd",
          "description": "SSDs, HDDs, and NVMe drives for fast and reliable storage",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 32,
        "stock": 27,
        "name": "Samsung T7 Shield 2TB Portable SSD",
        "brand": "Samsung",
        "model": "MU-PE2T0S/WW",
        "price": 349,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/a6/ad/1f/ad/01/v1_E10/E106EZC.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=284c8df4bef596f97ab07a325d7c97561af0afcb25b5da0959f91beb9e1abc9f",
        "isFavorite": false,
        "rating": 5,
        "createdAt": "2024-03-23T10:00:00",
        "canDelete": false,
        "category": {
          "id": 7,
          "name": "Storage",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4b/37/2f/8f/f9/v1_E10/E10AB4DL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=cf1e0760bd8f3907807b67f14cd1284d7f1eefb45072f3392fbc361c7ff2e4dd",
          "description": "SSDs, HDDs, and NVMe drives for fast and reliable storage",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 31,
        "stock": 36,
        "name": "Seagate Barracuda 4TB HDD",
        "brand": "Seagate",
        "model": "ST4000DM004",
        "price": 199,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/bf40e7fe-80fd-4c73-8bd6-441a221eca74/b4151b23-e3aa-4788-aed1-c7cec410966f.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=e5e156dd86117f5639b288355cd5a39b178d178a9215cf11a9aa7225990cb4c6",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-22T10:00:00",
        "canDelete": false,
        "category": {
          "id": 7,
          "name": "Storage",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4b/37/2f/8f/f9/v1_E10/E10AB4DL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=cf1e0760bd8f3907807b67f14cd1284d7f1eefb45072f3392fbc361c7ff2e4dd",
          "description": "SSDs, HDDs, and NVMe drives for fast and reliable storage",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 30,
        "stock": 61,
        "name": "WD Black SN850X 1TB NVMe SSD",
        "brand": "Western Digital",
        "model": "WDS100T2XHE",
        "price": 299,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/aa/52/54/ad/f5/v1_E11/E113CTNR.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=c16c16c498ae5927301df064921e2330ec26504c74c01c3871d4654cb7b5b28a",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-21T10:00:00",
        "canDelete": false,
        "category": {
          "id": 7,
          "name": "Storage",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4b/37/2f/8f/f9/v1_E10/E10AB4DL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=cf1e0760bd8f3907807b67f14cd1284d7f1eefb45072f3392fbc361c7ff2e4dd",
          "description": "SSDs, HDDs, and NVMe drives for fast and reliable storage",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 29,
        "stock": 84,
        "name": "Samsung 990 Pro 2TB NVMe SSD",
        "brand": "Samsung",
        "model": "MZ-V9P2T0BW",
        "price": 499,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/1c/ac/6f/65/e1/v1_E10/E104TQ4.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=545954dbc01bba2f286dd5b2ded810f866a8d28bd949db79bb6fe4e096d7add1",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-20T10:00:00",
        "canDelete": false,
        "category": {
          "id": 7,
          "name": "Storage",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4b/37/2f/8f/f9/v1_E10/E10AB4DL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=cf1e0760bd8f3907807b67f14cd1284d7f1eefb45072f3392fbc361c7ff2e4dd",
          "description": "SSDs, HDDs, and NVMe drives for fast and reliable storage",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 28,
        "stock": 35,
        "name": "AMD Radeon RX 7600 XT",
        "brand": "AMD",
        "model": "RX7600XT-16G",
        "price": 849,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/0b/70/01/4f/43/v1_E10/E101GXX5.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=5dc22c2d1caea311300ffafceb1114b109c6e03f27ac1868f68c7b040e816bb3",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-18T10:00:00",
        "canDelete": false,
        "category": {
          "id": 6,
          "name": "Graphics Cards",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/f9/31/3a/de/b2/v1_E10/E1073MY0.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=e474512278af6be9755a85ab2368f4a2fa5c866f0e73149e98485739d59ff5df",
          "description": "High-performance GPUs for gaming and content creation",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 27,
        "stock": 88,
        "name": "AMD Radeon RX 7900 XTX",
        "brand": "AMD",
        "model": "RX7900XTX-24G-REF",
        "price": 2499,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/16/be/4a/70/01/v1_E10/E106DY5J.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=06304117400baec5e7d30db4bc84e95f6a0f8f51108db0a0b284ed055f5b3694",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-17T10:00:00",
        "canDelete": false,
        "category": {
          "id": 6,
          "name": "Graphics Cards",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/f9/31/3a/de/b2/v1_E10/E1073MY0.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=e474512278af6be9755a85ab2368f4a2fa5c866f0e73149e98485739d59ff5df",
          "description": "High-performance GPUs for gaming and content creation",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 26,
        "stock": 26,
        "name": "NVIDIA GeForce RTX 4070 Ti Super",
        "brand": "NVIDIA",
        "model": "RTX4070TIS-16G",
        "price": 2199,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/76/68/7e/21/0f/v1_E10/E106PW13.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=9a024fe910d98ec9f6f6e4cbfe4a26e71ae50c552412cd88cc1e73d900a5db08",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-16T10:00:00",
        "canDelete": false,
        "category": {
          "id": 6,
          "name": "Graphics Cards",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/f9/31/3a/de/b2/v1_E10/E1073MY0.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=e474512278af6be9755a85ab2368f4a2fa5c866f0e73149e98485739d59ff5df",
          "description": "High-performance GPUs for gaming and content creation",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 25,
        "stock": 84,
        "name": "NVIDIA GeForce RTX 4080 Super",
        "brand": "NVIDIA",
        "model": "RTX4080S-FE-16G",
        "price": 2749,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/ee/f9/35/e3/v1_E10/E10AJLIO.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=6d5eea04f7f5f0e3f7c4b92e00c32e6fac8ff7f38f85b00964953f366d1c56bb",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-15T10:00:00",
        "canDelete": false,
        "category": {
          "id": 6,
          "name": "Graphics Cards",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/f9/31/3a/de/b2/v1_E10/E1073MY0.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=e474512278af6be9755a85ab2368f4a2fa5c866f0e73149e98485739d59ff5df",
          "description": "High-performance GPUs for gaming and content creation",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 38,
        "stock": 13,
        "name": "SteelSeries Arctis Nova Pro Wireless",
        "brand": "SteelSeries",
        "model": "61520",
        "price": 1099,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/23/54/ba/6c/09/v1_E10/E1028XIQ.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=81817bebbaa560788d4877350227de06dac7477fc104a10253ea9ed59db0009d",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-15T10:00:00",
        "canDelete": false,
        "category": {
          "id": 5,
          "name": "Headphones & Audio",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/36/12/cf/55/b4/v1_E10/E10656CK.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=ca21eca4b3f6e1177deaf63cd96ef626a52a9ad53c6da3a01f51a9de9decca9a",
          "description": "Over-ear headphones, earbuds, and professional audio gear",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 24,
        "stock": 21,
        "name": "Bose QuietComfort Ultra Headphones",
        "brand": "Bose",
        "model": "QC-Ultra-Black",
        "price": 999,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/74/9e/89/09/39/v1_E10/E107KEAB.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=b39a7720abd7af64e63d435597baea18722846f81d41de19f8e2daca9f8f2d7e",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-14T10:00:00",
        "canDelete": false,
        "category": {
          "id": 5,
          "name": "Headphones & Audio",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/36/12/cf/55/b4/v1_E10/E10656CK.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=ca21eca4b3f6e1177deaf63cd96ef626a52a9ad53c6da3a01f51a9de9decca9a",
          "description": "Over-ear headphones, earbuds, and professional audio gear",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 23,
        "stock": 78,
        "name": "Samsung Galaxy Buds3 Pro",
        "brand": "Samsung",
        "model": "SM-R630NZAAXFE",
        "price": 599,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/8b/b2/57/66/0d/v1_E10/E102IW4H.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=22cc6c39a7a39b64944f4110ee6ea1dec0167db6e253bd19340e5c8517a9ba30",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-13T10:00:00",
        "canDelete": false,
        "category": {
          "id": 5,
          "name": "Headphones & Audio",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/36/12/cf/55/b4/v1_E10/E10656CK.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=ca21eca4b3f6e1177deaf63cd96ef626a52a9ad53c6da3a01f51a9de9decca9a",
          "description": "Over-ear headphones, earbuds, and professional audio gear",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 22,
        "stock": 69,
        "name": "Apple AirPods Pro (2nd Gen)",
        "brand": "Apple",
        "model": "MQD83LL/A",
        "price": 699,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/92/7d/37/09/bf/v1_E10/E1082UXI.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=a48ce666a5721dbd2c3954f82384adddd80256453ab73a5ea9bf5d61f0333ff3",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-12T10:00:00",
        "canDelete": false,
        "category": {
          "id": 5,
          "name": "Headphones & Audio",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/36/12/cf/55/b4/v1_E10/E10656CK.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=ca21eca4b3f6e1177deaf63cd96ef626a52a9ad53c6da3a01f51a9de9decca9a",
          "description": "Over-ear headphones, earbuds, and professional audio gear",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 21,
        "stock": 44,
        "name": "Sony WH-1000XM5",
        "brand": "Sony",
        "model": "WH1000XM5-Black",
        "price": 949,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4a/7d/60/83/0d/v1_E10/E108CA8B.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=62444ce0f11600e1cc5db47dfec67a8024f98a22d64c3f97894a64e178d66b5c",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-10T10:00:00",
        "canDelete": false,
        "category": {
          "id": 5,
          "name": "Headphones & Audio",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/36/12/cf/55/b4/v1_E10/E10656CK.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=ca21eca4b3f6e1177deaf63cd96ef626a52a9ad53c6da3a01f51a9de9decca9a",
          "description": "Over-ear headphones, earbuds, and professional audio gear",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 37,
        "stock": 9,
        "name": "Corsair K100 RGB Mechanical Keyboard",
        "brand": "Corsair",
        "model": "CH-912A01A-NA",
        "price": 649,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/a2/0a/93/19/3f/v1_E11/E114GFUW.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=00e61d4bb62ed0221e913888ddcee46c749aa4369c6e6eee4f64d9c62e74e21d",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-05T10:00:00",
        "canDelete": false,
        "category": {
          "id": 4,
          "name": "Keyboards & Mice",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d3/3c/e8/88/d3/v1_E10/E10FNQU.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=d061494ef8810aee5994ba48fbbb2b4b7e0594d5f82e4ee5659696b44db91239",
          "description": "Mechanical keyboards, wireless mice, and ergonomic peripherals",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 20,
        "stock": 54,
        "name": "Razer DeathAdder V3 Pro",
        "brand": "Razer",
        "model": "RZ01-DeathAdder-V3-Pro",
        "price": 349,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/f9/3f/75/4e/66/v1_E10/E105ZYW.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=144833a6a3eac76d3a7b4fa9838e9fa50032f705942196e9b0bfdf70c3213fae",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-04T10:00:00",
        "canDelete": false,
        "category": {
          "id": 4,
          "name": "Keyboards & Mice",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d3/3c/e8/88/d3/v1_E10/E10FNQU.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=d061494ef8810aee5994ba48fbbb2b4b7e0594d5f82e4ee5659696b44db91239",
          "description": "Mechanical keyboards, wireless mice, and ergonomic peripherals",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 19,
        "stock": 80,
        "name": "Logitech MX Master 3S",
        "brand": "Logitech",
        "model": "MX-MASTER-3S-GRAPHITE",
        "price": 279,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/9c/62/31/0a/fe/v1_E11/E1182W8M.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=f7f5ac05b3d7c93f9b15edb40d9866ca8fd6b341d757420a9403b845637aac25",
        "isFavorite": false,
        "rating": 3,
        "createdAt": "2024-03-03T10:00:00",
        "canDelete": false,
        "category": {
          "id": 4,
          "name": "Keyboards & Mice",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d3/3c/e8/88/d3/v1_E10/E10FNQU.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=d061494ef8810aee5994ba48fbbb2b4b7e0594d5f82e4ee5659696b44db91239",
          "description": "Mechanical keyboards, wireless mice, and ergonomic peripherals",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 18,
        "stock": 89,
        "name": "Logitech MX Keys S",
        "brand": "Logitech",
        "model": "MX-KEYS-S-GRAPHITE",
        "price": 399,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/fe/e3/a1/24/2c/v1_E10/E10A7XJJ.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=9fd93ddc61d53da7ccd933b7661a27c22113c56470007e8e06f32c548d15a73c",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-02T10:00:00",
        "canDelete": false,
        "category": {
          "id": 4,
          "name": "Keyboards & Mice",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d3/3c/e8/88/d3/v1_E10/E10FNQU.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=d061494ef8810aee5994ba48fbbb2b4b7e0594d5f82e4ee5659696b44db91239",
          "description": "Mechanical keyboards, wireless mice, and ergonomic peripherals",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 17,
        "stock": 36,
        "name": "Keychron Q1 Pro Wireless",
        "brand": "Keychron",
        "model": "Q1-Pro-K-Red",
        "price": 549,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/a7/a2/a1/5d/bf/v1_E10/E109J299.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=79d95145970f24994e16d26b8e96d6bfa8b2246c6a228a6f9c5104d788b9b33b",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-03-01T10:00:00",
        "canDelete": false,
        "category": {
          "id": 4,
          "name": "Keyboards & Mice",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d3/3c/e8/88/d3/v1_E10/E10FNQU.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=d061494ef8810aee5994ba48fbbb2b4b7e0594d5f82e4ee5659696b44db91239",
          "description": "Mechanical keyboards, wireless mice, and ergonomic peripherals",
          "productCount": 5,
          "canDelete": false
        }
      },
      {
        "id": 16,
        "stock": 41,
        "name": "ASUS ProArt PA279CRV 27-inch",
        "brand": "ASUS",
        "model": "PA279CRV",
        "price": 1599,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d1/ee/dc/23/ef/v1_E10/E101MQ7U.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=1d53e0fe9a034cff3ef04f0df6c8dd963e7f28de62de86cd16ca983038dd60d4",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-26T10:00:00",
        "canDelete": false,
        "category": {
          "id": 3,
          "name": "Monitors",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b8/80/fe/d3/16/v1_E10/E107B5UY.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=a3da5bfe9bcca76ade2605ba7f6af0d3bfe4b80b68633856570f0841d4e2ebbc",
          "description": "4K, ultrawide, and gaming displays for every setup",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 15,
        "stock": 91,
        "name": "Dell S2722DGM 27-inch Gaming",
        "brand": "Dell",
        "model": "S2722DGM",
        "price": 899,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/cf/45/2a/33/8e/v1_E10/E10548W3.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=b2d81a0140e67c964e9747b87215dc8647410d7eea1764783993f6505c0fb2ea",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-24T10:00:00",
        "canDelete": false,
        "category": {
          "id": 3,
          "name": "Monitors",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b8/80/fe/d3/16/v1_E10/E107B5UY.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=a3da5bfe9bcca76ade2605ba7f6af0d3bfe4b80b68633856570f0841d4e2ebbc",
          "description": "4K, ultrawide, and gaming displays for every setup",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 14,
        "stock": 89,
        "name": "Samsung Odyssey G9 49-inch",
        "brand": "Samsung",
        "model": "LS49CG954ENXZA",
        "price": 3599,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/87/d0/eb/b0/04/v1_E10/E10IBDJX.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=b9fcae705f017b4f3c889feffa3d27cf7bc4178e4ad0fb1dfa705bf734968974",
        "isFavorite": false,
        "rating": 4,
        "createdAt": "2024-02-22T10:00:00",
        "canDelete": false,
        "category": {
          "id": 3,
          "name": "Monitors",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b8/80/fe/d3/16/v1_E10/E107B5UY.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=a3da5bfe9bcca76ade2605ba7f6af0d3bfe4b80b68633856570f0841d4e2ebbc",
          "description": "4K, ultrawide, and gaming displays for every setup",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 13,
        "stock": 93,
        "name": "LG 27GP950-B UltraGear 4K",
        "brand": "LG",
        "model": "27GP950-B",
        "price": 1799,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/f0/77/ce/58/v1_E10/E106ZJJ0.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=e5b045fe37d7b798fb1b6ebd4f8e8b21ba17d4808770918b648a107199b042a6",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-20T10:00:00",
        "canDelete": false,
        "category": {
          "id": 3,
          "name": "Monitors",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b8/80/fe/d3/16/v1_E10/E107B5UY.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=a3da5bfe9bcca76ade2605ba7f6af0d3bfe4b80b68633856570f0841d4e2ebbc",
          "description": "4K, ultrawide, and gaming displays for every setup",
          "productCount": 4,
          "canDelete": false
        }
      },
      {
        "id": 40,
        "stock": 95,
        "name": "OnePlus 12",
        "brand": "OnePlus",
        "model": "OnePlus12-256-Silky-Black",
        "price": 2299,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/87/85/24/13/f6/v1_E10/E107C3JA.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=d9c97dbf3fe5d3858d12737991ffe7bf0367d753cb28669f85a5dceb86bbb118",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-16T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 12,
        "stock": 4,
        "name": "Xiaomi 14 Pro",
        "brand": "Xiaomi",
        "model": "Xiaomi14Pro-256-Black",
        "price": 2799,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/0d/1d/e9/a7/3a/v1_E10/E105S2D8.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=ed851ef39645260eaccc7a148677bbbed589872ecc2c3d755dbfd3875d1b2972",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-15T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 11,
        "stock": 26,
        "name": "Google Pixel 8 Pro",
        "brand": "Google",
        "model": "Pixel8Pro-128-Obsidian",
        "price": 2499,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/5f/48/43/49/d0/v1_E10/E103BVO8.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=837c503f4c0c482aa88f35ac71d472906c6162a16eccc153c7d160a3d93bf576",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-14T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 10,
        "stock": 85,
        "name": "Samsung Galaxy S24",
        "brand": "Samsung",
        "model": "SM-S921B-128-Cobalt",
        "price": 2199,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b5/e6/93/7b/44/v1_E10/E106HL1T.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=b6d4dfaf408e5c70ec75abc5623a89411719a7ccd5c86d1aebac541dd90ca8da",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-13T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 9,
        "stock": 28,
        "name": "Samsung Galaxy S24 Ultra",
        "brand": "Samsung",
        "model": "SM-S928B-256-Titanium",
        "price": 3499,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/6c/83/dd/86/b1/v1_E10/E102AQTR.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=3680cd466cdf3207d3b1820c6b82f5402d7a627dd1b6ff39966b027842540f09",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-12T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 8,
        "stock": 1,
        "name": "iPhone 15",
        "brand": "Apple",
        "model": "iPhone15-128-Blue",
        "price": 2399,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/2670752f-d9f8-471c-964c-5b72cd015074/61fe7b83-c23e-43b8-b8a9-d8fa45841f24.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=96f51e6e3853e5ff998687a723cd5d05a96cd6eabbec3213dea8655fe5f11ef5",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-11T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 7,
        "stock": 28,
        "name": "iPhone 15 Pro",
        "brand": "Apple",
        "model": "iPhone15Pro-256-Black",
        "price": 2999,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/03/1c/68/94/2e/v1_E10/E1087S6P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=66a5c88a74d30c460a662a9c001cbb338c302a54d1c3d945eb1c731ddd54d6b7",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-10T10:00:00",
        "canDelete": false,
        "category": {
          "id": 2,
          "name": "Smartphones",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c9/5b/7b/b9/bc/v1_E10/E102AEW6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=72594b2d58ef115042e2d98e3efeb35eb68bdde0d3f19ce647f803bf0904a669",
          "description": "Latest flagship and mid-range mobile phones",
          "productCount": 7,
          "canDelete": false
        }
      },
      {
        "id": 6,
        "stock": 8,
        "name": "HP Spectre x360 14",
        "brand": "HP",
        "model": "Spectre-X360-14-EF2",
        "price": 3999,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/be/f7/dd/3f/77/v1_E10/E103FZJL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=b775e9fd52e7ba7358e0df865616766b5e74c8dd63e2513150b0ffc30e7b94a2",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-09T10:00:00",
        "canDelete": false,
        "category": {
          "id": 1,
          "name": "Laptops",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/1a/0c/42/e1/v1_E10/E109SN5P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=bd2d629211560af8a98ab85f6b3cbaa4c914fb4470d186b0e858f47e7f51bda4",
          "description": "Portable computers for work, gaming, and everyday use",
          "productCount": 6,
          "canDelete": false
        }
      },
      {
        "id": 5,
        "stock": 74,
        "name": "Lenovo ThinkPad X1 Carbon Gen 11",
        "brand": "Lenovo",
        "model": "X1-Carbon-G11-i7",
        "price": 4999,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c7/d6/6f/53/43/v1_E10/E109L3B8.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=c087ad3e0d82971f351e21d40191c05c75889518394ea176a7a3fea086b10c43",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-07T10:00:00",
        "canDelete": false,
        "category": {
          "id": 1,
          "name": "Laptops",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/1a/0c/42/e1/v1_E10/E109SN5P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=bd2d629211560af8a98ab85f6b3cbaa4c914fb4470d186b0e858f47e7f51bda4",
          "description": "Portable computers for work, gaming, and everyday use",
          "productCount": 6,
          "canDelete": false
        }
      },
      {
        "id": 4,
        "stock": 8,
        "name": "ASUS ROG Zephyrus G14",
        "brand": "ASUS",
        "model": "GA402XV-G14-2024",
        "price": 4199,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b2/4c/1b/ba/65/v1_E10/E106Q3M5.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=a03b742675bb7a4e7aa718a7da512d79d435be8772415b333c16fd36c32c1a5a",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-05T10:00:00",
        "canDelete": false,
        "category": {
          "id": 1,
          "name": "Laptops",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/1a/0c/42/e1/v1_E10/E109SN5P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=bd2d629211560af8a98ab85f6b3cbaa4c914fb4470d186b0e858f47e7f51bda4",
          "description": "Portable computers for work, gaming, and everyday use",
          "productCount": 6,
          "canDelete": false
        }
      },
      {
        "id": 3,
        "stock": 75,
        "name": "Dell XPS 15 9530",
        "brand": "Dell",
        "model": "XPS-15-9530-OLED",
        "price": 4799,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/96/63/90/a8/90/v1_E10/E1023SOL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=f68fab2de782cbc5ca8b36efa1f63af8270a880b504e4cd151d05043fc8ddc17",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-03T10:00:00",
        "canDelete": false,
        "category": {
          "id": 1,
          "name": "Laptops",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/1a/0c/42/e1/v1_E10/E109SN5P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=bd2d629211560af8a98ab85f6b3cbaa4c914fb4470d186b0e858f47e7f51bda4",
          "description": "Portable computers for work, gaming, and everyday use",
          "productCount": 6,
          "canDelete": false
        }
      },
      {
        "id": 2,
        "stock": 71,
        "name": "MacBook Air 15-inch M2",
        "brand": "Apple",
        "model": "MBA15-M2-2023",
        "price": 3799,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/97/49/0e/7d/4c/v1_E10/E105QHL0.jpeg?w=1600&cf_fit=scale-down&q=85&format=auto&s=690c271bb457b0623787ef8b73347fb1164bc4ff24206859277b4d33730aa5c5",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-02T10:00:00",
        "canDelete": false,
        "category": {
          "id": 1,
          "name": "Laptops",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/1a/0c/42/e1/v1_E10/E109SN5P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=bd2d629211560af8a98ab85f6b3cbaa4c914fb4470d186b0e858f47e7f51bda4",
          "description": "Portable computers for work, gaming, and everyday use",
          "productCount": 6,
          "canDelete": false
        }
      },
      {
        "id": 1,
        "stock": 84,
        "name": "MacBook Pro 14-inch M3 Pro",
        "brand": "Apple",
        "model": "MBP14-M3PRO-2023",
        "price": 5499,
        "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d4/e9/b3/31/7a/v1_E10/E1050PQL.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=5f61760483021e895eca0bae411aa241fc353a7f8459dbbf8272d9bd307698d5",
        "isFavorite": false,
        "rating": 0,
        "createdAt": "2024-02-01T10:00:00",
        "canDelete": false,
        "category": {
          "id": 1,
          "name": "Laptops",
          "imageUrl": "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/bf/1a/0c/42/e1/v1_E10/E109SN5P.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=bd2d629211560af8a98ab85f6b3cbaa4c914fb4470d186b0e858f47e7f51bda4",
          "description": "Portable computers for work, gaming, and everyday use",
          "productCount": 6,
          "canDelete": false
        }
      }
    ],
    "currentPage": 1,
    "totalPages": 1,
    "totalCount": 40,
    "pageSize": 100,
    "hasMore": false
  },
  "meta": {
    "name": "IT STEP Academy Georgia",
    "description": "IT STEP Academy Georgia არის საერთაშორისო IT აკადემია, რომელიც გთავაზობთ კურსებს პროგრამირებაში, ქსელურ ტექნოლოგიებში, დიზაინში და IT მხარდაჭერაში.",
    "website": "https://ge.itstep.org",
    "location": "თბილისი, საქართველო",
    "email": "info@ge.itstep.org"
  }
}
  ]
}
