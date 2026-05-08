import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ArticleService } from '../../../core/services/article.service';
import { Article } from '../../../core/models/models';

@Component({ standalone: false,
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css']
})
export class ArticleListComponent implements OnInit {
  articles: Article[] = [];
  loading = false;
  error = '';

  constructor(private articleService: ArticleService, private router: Router) {}

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.loading = true;
    this.error = '';
    this.articleService.getAll().subscribe({
      next: (articles) => {
        this.articles = articles;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  onEdit(article: Article): void {
    this.router.navigate(['/editor', article.id]);
  }

  onDelete(article: Article): void {
    this.articleService.delete(article.id!).subscribe({
      next: () => {
        this.articles = this.articles.filter(a => a.id !== article.id);
      },
      error: (err) => {
        this.error = err.message;
      }
    });
  }
}
