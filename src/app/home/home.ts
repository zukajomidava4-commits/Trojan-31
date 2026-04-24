// import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink } from "@angular/router";
// import { HttpClient, HttpHeaders } from '@angular/common/http';

// interface Category {
//   name: string;
//   count: number;
//   image: string;
// }

// interface Product {
//   name: string;
//   brand: string;
//   category: string;
//   price: number;
//   image: string;
//   badge?: string;
// }

// interface CountdownUnit {
//   value: string;
//   label: string;
// }

// interface TrustItem {
//   svg: string;
//   title: string;
//   desc: string;
// }

// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [CommonModule, RouterLink],
//   templateUrl: './home.html',
//   styleUrl: './home.scss',
// })
// export class HomeComponent  {
// products: any[] = [];
// loading = false;
// error = false;
//     constructor(private cdr : ChangeDetectorRef){

//     }

//   activeCat = 0;
//   cartCount = 3;

//   private countdownTarget = new Date();
//   private countdownInterval?: ReturnType<typeof setInterval>;

//   tickerItems: string[] = [
//     'FREE SHIPPING OVER $100',
//     'NEW ARRIVALS WEEKLY',
//     '2-YEAR WARRANTY',
//     'PREMIUM SUPPORT 24/7',
//     'SECURE CHECKOUT',
//     'EASY 30-DAY RETURNS',
//   ];

//   countdown: CountdownUnit[] = [
//     { value: '11', label: 'Days' },
//     { value: '23', label: 'Hours' },
//     { value: '47', label: 'Mins' },
//     { value: '59', label: 'Secs' },
//   ];

//   categories: Category[] = [
//     {
//       name: 'Laptops',
//       count: 6,
//       image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80',
//     },
//     {
//       name: 'Smartphones',
//       count: 7,
//       image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=100&q=80',
//     },
//     {
//       name: 'Monitors',
//       count: 4,
//       image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&q=80',
//     },
//     {
//       name: 'Keyboards & Mice',
//       count: 5,
//       image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80',
//     },
//   ];


//   trust: TrustItem[] = [
//     { svg: 'truck',   title: 'Free Shipping',   desc: 'On orders over $100' },
//     { svg: 'shield',  title: 'Secure Payment',  desc: '100% secure transactions' },
//     { svg: 'rotate',  title: 'Easy Returns',    desc: '30-day return policy' },
//     { svg: 'headset', title: '24/7 Support',    desc: 'Dedicated customer care' },
//   ];

//   ngOnInit(): void {
//     // Set countdown target to 12 days from now
//     this.countdownTarget = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000);
//     this.updateCountdown();
//     this.countdownInterval = setInterval(() => this.updateCountdown(), 1000);
//   }

//   ngOnDestroy(): void {
//     if (this.countdownInterval) {
//       clearInterval(this.countdownInterval);
//     }
//   }

//   private updateCountdown(): void {
//     const diff = Math.max(0, this.countdownTarget.getTime() - Date.now());
//     const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
//     const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
//     const mins  = Math.floor((diff / (1000 * 60)) % 60);
//     const secs  = Math.floor((diff / 1000) % 60);

//     this.countdown = [
//       { value: days.toString().padStart(2, '0'),  label: 'Days'  },
//       { value: hours.toString().padStart(2, '0'), label: 'Hours' },
//       { value: mins.toString().padStart(2, '0'),  label: 'Mins'  },
//       { value: secs.toString().padStart(2, '0'),  label: 'Secs'  },
//     ];
//   }

//   addToCart(product: Product): void {
//     this.cartCount++;
//     console.log(`Added to cart: ${product.name}`);
//   }


// }



import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Category {
  name: string;
  count: number;
  image: string;
}

interface Product {
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
}

interface ApiProduct {
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
}

interface CountdownUnit {
  value: string;
  label: string;
}

interface TrustItem {
  svg: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit, OnDestroy {

  products: ApiProduct[] = [];
  loading = false;
  error = false;

  constructor(
    private cdr: ChangeDetectorRef,
    private http: HttpClient
  ) {}

  activeCat = 0;
  cartCount = 3;

  private countdownTarget = new Date();
  private countdownInterval?: ReturnType<typeof setInterval>;

  tickerItems: string[] = [
    'FREE SHIPPING OVER $100',
    'NEW ARRIVALS WEEKLY',
    '2-YEAR WARRANTY',
    'PREMIUM SUPPORT 24/7',
    'SECURE CHECKOUT',
    'EASY 30-DAY RETURNS',
  ];

  countdown: CountdownUnit[] = [
    { value: '11', label: 'Days' },
    { value: '23', label: 'Hours' },
    { value: '47', label: 'Mins' },
    { value: '59', label: 'Secs' },
  ];

  categories: Category[] = [
    {
      name: 'Laptops',
      count: 6,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80',
    },
    {
      name: 'Smartphones',
      count: 7,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=100&q=80',
    },
    {
      name: 'Monitors',
      count: 4,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&q=80',
    },
    {
      name: 'Keyboards & Mice',
      count: 5,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&q=80',
    },
  ];

  trust: TrustItem[] = [
    { svg: 'truck',   title: 'Free Shipping',   desc: 'On orders over $100' },
    { svg: 'shield',  title: 'Secure Payment',  desc: '100% secure transactions' },
    { svg: 'rotate',  title: 'Easy Returns',    desc: '30-day return policy' },
    { svg: 'headset', title: '24/7 Support',    desc: 'Dedicated customer care' },
  ];

  ngOnInit(): void {
    // countdown
    this.countdownTarget = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000);
    this.updateCountdown();
    this.countdownInterval = setInterval(() => this.updateCountdown(), 1000);

    // API call
    this.loadProducts();
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  // ✅ API METHOD
  loadProducts(): void {
    this.loading = true;
    this.error = false;

    const headers = new HttpHeaders({
      'X-API-KEY': '1405a8c2-b379-42db-925b-4e85eeb0534e',
      'Content-Type': 'application/json'
    });

    this.http.post<any>(
      'https://shopapi.stepacademy.ge/api/products',
      {},
      { headers }
    ).subscribe({
      next: (res) => {
        const data = Array.isArray(res) ? res : res.data ?? [];

        // map API → UI model
        this.products = data.map((p: any) => ({
          name: p.name,
          brand: p.brand,
          price: p.price,
          imageUrl: p.imageUrl
        }));

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('API error:', err);
        this.error = true;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  private updateCountdown(): void {
    const diff = Math.max(0, this.countdownTarget.getTime() - Date.now());
    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins  = Math.floor((diff / (1000 * 60)) % 60);
    const secs  = Math.floor((diff / 1000) % 60);

    this.countdown = [
      { value: days.toString().padStart(2, '0'),  label: 'Days'  },
      { value: hours.toString().padStart(2, '0'), label: 'Hours' },
      { value: mins.toString().padStart(2, '0'),  label: 'Mins'  },
      { value: secs.toString().padStart(2, '0'),  label: 'Secs'  },
    ];
  }

  addToCart(product: ApiProduct): void {
    this.cartCount++;
    console.log(`Added to cart: ${product.name}`);
  }
}




