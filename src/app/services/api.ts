// import { HttpClient } from '@angular/common/http';
// import { ChangeDetectorRef, Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Api {
//   constructor(private http: HttpClient) {}
  

//   baseUrl = 'https://shopapi.stepacademy.ge/api/';
//   baseUrl2 = 'https://shopapi.stepacademy.ge/api/';
//   baseUrl3 = 'https://shopapi.stepacademy.ge/api/products?Take=100&Page=1'
// // auth/login
//   apiKey = '1405a8c2-b379-42db-925b-4e85eeb0534e';

//   getAll(url: string) {
//     return this.http.get(this.baseUrl + url);
    
//   }

//   getAll2(url: string) {
//     return this.http.get(this.baseUrl2 + url, {
//       headers: {
//         'X-API-KEY': this.apiKey,
        
//       },
//     });
//   }
  
//     get(url : string) {
//       return this.http.get(this.baseUrl3 + url, {
//         headers: {
//           'X-API-KEY': this.apiKey,
//         },
//       })
//     }


//   postObj(url: string, obj: any){
//     return this.http.post(this.baseUrl2+url,obj, {
//         headers: {
//         'X-API-KEY': this.apiKey,
//       }
//     } )
//   }
// }




import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  postObj(arg0: string, value: any) {
    throw new Error('Method not implemented.');
  }

  constructor(private http: HttpClient) {}

  baseUrl = 'https://shopapi.stepacademy.ge/api/';
  apiKey = '1405a8c2-b379-42db-925b-4e85eeb0534e';

  private getHeaders() {
    return new HttpHeaders({
      'X-API-KEY': this.apiKey,
      'Content-Type': 'application/json'
    });
  }

  // ✅ GET with API key
  get(url: string) {
    return this.http.get(this.baseUrl + url, {
      headers: this.getHeaders()
    });
  }

  // ✅ POST with API key
  post(url: string, body: any) {
    return this.http.post(this.baseUrl + url, body, {
      headers: this.getHeaders()
    });
  }
}

