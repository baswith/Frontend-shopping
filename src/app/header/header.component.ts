import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

export class HeaderComponent {
  userInfo: any = []

  constructor(private router: Router) { }

  ngOnInit() {
    this.userInfo = sessionStorage.getItem('user')
  }

  logout() {
    sessionStorage.removeItem('user')
    this.router.navigateByUrl('/')
  }

}
