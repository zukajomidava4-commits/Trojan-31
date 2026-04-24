import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from "@angular/router";

interface Category {
  name: string;
  count: number;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {

  dropdownOpen = false;
  searchQuery = '';

  categories: Category[] = [
    { name: 'Laptops',            count: 6 },
    { name: 'Smartphones',        count: 7 },
    { name: 'Monitors',           count: 4 },
    { name: 'Keyboards & Mice',   count: 5 },
    { name: 'Headphones & Audio', count: 5 },
    { name: 'Graphics Cards',     count: 4 },
    { name: 'Storage',            count: 5 },
    { name: 'Networking',         count: 4 },
  ];
 

  selectCategory(cat: Category): void {
    console.log('Selected category:', cat.name);
    this.dropdownOpen = false;
    // router.navigate(['/shop'], { queryParams: { category: cat.name } })
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      console.log('Search:', this.searchQuery);
    }
  }
}