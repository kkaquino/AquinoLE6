import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Post } from '../../models/post.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-detail',
  imports: [CommonModule],
  templateUrl: './post-detail.component.html'
})
export class PostDetailComponent implements OnInit {
  post?: Post;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.initData(id);
  }

  initData(id: number): void {
    this.http.get<Post>(`https://localhost:7081/api/Post/${id}`)
    .subscribe({
      next: (data: Post) => {
        this.post = data;
        console.log('Post details:', this.post);
      },
      error: (error) => {
        console.error('Error fetching post:', error);
      }
    });
  }
}