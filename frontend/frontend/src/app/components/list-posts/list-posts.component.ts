import { Component, OnInit } from '@angular/core';
import { Post } from '../../models/post.model';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-posts',
  imports: [CommonModule, RouterModule],
  templateUrl: './list-posts.component.html',
  styleUrl: './list-posts.component.css'
})
export class ListPostsComponent implements OnInit {
  posts: Post[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.initData();
  }
  
  initData(): void {
    this.http.get<Post[]>('https://localhost:7081/api/Post/list')
    .subscribe({
      next: (data: Post[]) => {
        this.posts = data;
        console.log('Posts loaded:', this.posts);
      },
      error: (error) => {
        console.error('Error fetching posts:', error);
      }
    });
  }
}