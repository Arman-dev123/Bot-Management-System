// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, RouterLink } from '@angular/router';
// import { MatIconModule } from '@angular/material/icon';
// import { MatButtonModule } from '@angular/material/button';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import { MatRippleModule } from '@angular/material/core';
// import { AuthService } from '../../services/auth.service';
// import { BotService } from '../../services/bot.service';
// import { DashboardService } from '../../services/dashboard.service';
// import { DashboardStats, Bot } from '../../models/models';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule, RouterLink, MatIconModule, MatButtonModule, MatProgressSpinnerModule, MatRippleModule],
//   template: `
//     <div class="app-layout">
//       <!-- Sidebar -->
//       <aside class="sidebar">
//         <div class="sidebar-logo">
//           <mat-icon>smart_toy</mat-icon>
//           <span>BotPlatform</span>
//         </div>

//         <nav class="sidebar-nav">
//           <div class="nav-section-label">Menu</div>
//           <a class="nav-item active" routerLink="/dashboard" matRipple>
//             <mat-icon>dashboard</mat-icon><span>Dashboard</span>
//           </a>
//           <a class="nav-item" routerLink="/bots/create" matRipple>
//             <mat-icon>add_circle</mat-icon><span>Create Bot</span>
//           </a>

//           @if (bots.length > 0) {
//             <div class="nav-section-label" style="margin-top:16px">My Bots</div>
//             @for (bot of bots; track bot.id) {
//               <a class="nav-item" [routerLink]="['/chat', bot.id]" matRipple>
//                 <mat-icon>smart_toy</mat-icon>
//                 <span>{{ bot.botName }}</span>
//               </a>
//             }
//           }
//         </nav>

//         <div class="sidebar-bottom">
//           <div class="user-info">
//             <div class="user-avatar">{{ userInitial }}</div>
//             <div>
//               <div class="user-name">{{ currentUser?.name }}</div>
//               <div class="user-email">{{ currentUser?.email }}</div>
//             </div>
//           </div>
//           <button mat-icon-button (click)="logout()" title="Logout">
//             <mat-icon>logout</mat-icon>
//           </button>
//         </div>
//       </aside>

//       <!-- Main -->
//       <main class="main-content">
//         <header class="page-header">
//           <div>
//             <h1>Dashboard</h1>
//             <p>Welcome back, {{ currentUser?.name }}</p>
//           </div>
//           <button mat-raised-button routerLink="/bots/create" class="create-btn">
//             <mat-icon>add</mat-icon> New Bot
//           </button>
//         </header>

//         @if (loading) {
//           <div class="loading-center"><mat-spinner diameter="40"></mat-spinner></div>
//         } @else {
//           <!-- Stats cards -->
//           <div class="stats-grid">
//             <div class="stat-card">
//               <div class="stat-icon bots-icon"><mat-icon>smart_toy</mat-icon></div>
//               <div class="stat-info">
//                 <div class="stat-value">{{ stats?.totalBots ?? 0 }}</div>
//                 <div class="stat-label">Total Bots</div>
//               </div>
//             </div>
//             <div class="stat-card">
//               <div class="stat-icon messages-icon"><mat-icon>chat_bubble</mat-icon></div>
//               <div class="stat-info">
//                 <div class="stat-value">{{ stats?.totalMessages ?? 0 }}</div>
//                 <div class="stat-label">Total Messages</div>
//               </div>
//             </div>
//             <div class="stat-card">
//               <div class="stat-icon active-icon"><mat-icon>bolt</mat-icon></div>
//               <div class="stat-info">
//                 <div class="stat-value">{{ stats?.recentBots?.length ?? 0 }}</div>
//                 <div class="stat-label">Recent Bots</div>
//               </div>
//             </div>
//           </div>

//           <!-- Bots section -->
//           <section class="section">
//             <div class="section-header">
//               <h2>My Bots</h2>
//               <a routerLink="/bots/create" class="see-all">+ Add Bot</a>
//             </div>

//             @if (bots.length === 0) {
//               <div class="empty-state">
//                 <mat-icon>smart_toy</mat-icon>
//                 <h3>No bots yet</h3>
//                 <p>Create your first Dialogflow bot to get started</p>
//                 <button mat-raised-button routerLink="/bots/create" class="create-btn">
//                   Create Bot
//                 </button>
//               </div>
//             } @else {
//               <div class="bots-grid">
//                 @for (bot of bots; track bot.id) {
//                   <div class="bot-card" (click)="openChat(bot.id)" matRipple>
//                     <div class="bot-card-header">
//                       <div class="bot-icon"><mat-icon>smart_toy</mat-icon></div>
//                       <div class="bot-menu">
//                         <button mat-icon-button (click)="deleteBot($event, bot.id)" title="Delete">
//                           <mat-icon>delete_outline</mat-icon>
//                         </button>
//                       </div>
//                     </div>
//                     <h3 class="bot-name">{{ bot.botName }}</h3>
//                     <p class="bot-project">{{ bot.projectId }}</p>
//                     <div class="bot-meta">
//                       <span class="lang-badge">{{ bot.languageCode }}</span>
//                       <span class="date">{{ bot.createdDate | date:'MMM d' }}</span>
//                     </div>
//                     <button mat-stroked-button class="chat-btn" (click)="openChat(bot.id); $event.stopPropagation()">
//                       <mat-icon>chat</mat-icon> Chat
//                     </button>
//                   </div>
//                 }
//               </div>
//             }
//           </section>
//         }
//       </main>
//     </div>
//   `,
//   styles: [`
//     .app-layout { display: flex; min-height: 100vh; background: #0d1117; }

//     /* Sidebar */
//     .sidebar {
//       width: 260px; min-height: 100vh; background: #0f0f23;
//       border-right: 1px solid rgba(255,255,255,0.08);
//       display: flex; flex-direction: column; padding: 24px 0; flex-shrink: 0;
//     }
//     .sidebar-logo {
//       display: flex; align-items: center; gap: 10px;
//       padding: 0 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.06);
//       color: white; font-size: 16px; font-weight: 700;
//     }
//     .sidebar-logo mat-icon { color: #8b5cf6; font-size: 28px; width: 28px; height: 28px; }
//     .sidebar-nav { flex: 1; padding: 16px 12px; }
//     .nav-section-label {
//       font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.3);
//       text-transform: uppercase; letter-spacing: 1px; padding: 0 8px 8px;
//     }
//     .nav-item {
//       display: flex; align-items: center; gap: 10px; padding: 10px 12px;
//       border-radius: 8px; color: rgba(255,255,255,0.6); text-decoration: none;
//       transition: all 0.2s; cursor: pointer; font-size: 14px; font-weight: 500;
//       margin-bottom: 2px;
//     }
//     .nav-item:hover, .nav-item.active {
//       background: rgba(139,92,246,0.15); color: white;
//     }
//     .nav-item.active mat-icon { color: #8b5cf6; }
//     .nav-item mat-icon { font-size: 20px; width: 20px; height: 20px; }
//     .sidebar-bottom {
//       padding: 16px 20px 0; border-top: 1px solid rgba(255,255,255,0.06);
//       display: flex; align-items: center; gap: 8px;
//     }
//     .user-info { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
//     .user-avatar {
//       width: 36px; height: 36px; border-radius: 50%;
//       background: linear-gradient(135deg, #6366f1, #8b5cf6);
//       display: flex; align-items: center; justify-content: center;
//       color: white; font-weight: 700; font-size: 14px; flex-shrink: 0;
//     }
//     .user-name { color: white; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
//     .user-email { color: rgba(255,255,255,0.4); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

//     /* Main */
//     .main-content { flex: 1; padding: 40px; overflow-y: auto; }
//     .page-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 32px; }
//     .page-header h1 { color: white; font-size: 28px; font-weight: 700; margin: 0 0 4px; }
//     .page-header p { color: rgba(255,255,255,0.5); margin: 0; font-size: 14px; }
//     .create-btn {
//       background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
//       color: white !important; font-weight: 600;
//     }
//     .loading-center { display: flex; justify-content: center; padding: 80px; }

//     .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 40px; }
//     .stat-card {
//       background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
//       border-radius: 12px; padding: 24px; display: flex; align-items: center; gap: 16px;
//     }
//     .stat-icon {
//       width: 52px; height: 52px; border-radius: 12px;
//       display: flex; align-items: center; justify-content: center; flex-shrink: 0;
//     }
//     .bots-icon { background: rgba(99,102,241,0.2); }
//     .bots-icon mat-icon { color: #6366f1; }
//     .messages-icon { background: rgba(16,185,129,0.2); }
//     .messages-icon mat-icon { color: #10b981; }
//     .active-icon { background: rgba(245,158,11,0.2); }
//     .active-icon mat-icon { color: #f59e0b; }
//     .stat-value { color: white; font-size: 28px; font-weight: 700; line-height: 1; }
//     .stat-label { color: rgba(255,255,255,0.5); font-size: 13px; margin-top: 4px; }

//     .section { margin-bottom: 32px; }
//     .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
//     .section-header h2 { color: white; font-size: 18px; font-weight: 600; margin: 0; }
//     .see-all { color: #8b5cf6; text-decoration: none; font-size: 14px; font-weight: 500; }

//     .empty-state {
//       text-align: center; padding: 64px 24px;
//       background: rgba(255,255,255,0.03); border: 1px dashed rgba(255,255,255,0.1);
//       border-radius: 12px;
//     }
//     .empty-state mat-icon { font-size: 48px; width: 48px; height: 48px; color: rgba(255,255,255,0.2); }
//     .empty-state h3 { color: white; font-size: 18px; margin: 16px 0 8px; }
//     .empty-state p { color: rgba(255,255,255,0.4); margin: 0 0 24px; }

//     .bots-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
//     .bot-card {
//       background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
//       border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.2s;
//     }
//     .bot-card:hover { border-color: rgba(139,92,246,0.4); background: rgba(139,92,246,0.05); transform: translateY(-2px); }
//     .bot-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
//     .bot-icon {
//       width: 40px; height: 40px; background: linear-gradient(135deg, #6366f1, #8b5cf6);
//       border-radius: 10px; display: flex; align-items: center; justify-content: center;
//     }
//     .bot-icon mat-icon { color: white; font-size: 22px; width: 22px; height: 22px; }
//     .bot-name { color: white; font-size: 16px; font-weight: 600; margin: 0 0 4px; }
//     .bot-project { color: rgba(255,255,255,0.4); font-size: 12px; margin: 0 0 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
//     .bot-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
//     .lang-badge {
//       background: rgba(139,92,246,0.2); color: #a78bfa;
//       padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;
//     }
//     .date { color: rgba(255,255,255,0.3); font-size: 12px; }
//     .chat-btn { width: 100%; color: #8b5cf6 !important; border-color: rgba(139,92,246,0.4) !important; }
//     .bot-menu button { color: rgba(255,255,255,0.3); }
//   `]
// })
// export class DashboardComponent implements OnInit {
//   stats: DashboardStats | null = null;
//   bots: Bot[] = [];
//   loading = true;

//   get currentUser() { return this.auth.currentUser(); }
//   get userInitial() { return this.currentUser?.name?.charAt(0).toUpperCase() ?? '?'; }

//   constructor(
//     private auth: AuthService,
//     private botService: BotService,
//     private dashboardService: DashboardService,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.dashboardService.getStats().subscribe({
//       next: (stats) => { this.stats = stats; this.loading = false; }
//     });

//     this.botService.getBots().subscribe({
//       next: (bots) => this.bots = bots,
//       error: () => this.loading = false
//     });
//   }

//   openChat(botId: string) {
//     this.router.navigate(['/chat', botId]);
//   }

//   deleteBot(event: Event, botId: string) {
//     event.stopPropagation();
//     if (!confirm('Delete this bot? This cannot be undone.')) return;
//     this.botService.deleteBot(botId).subscribe(() => {
//       this.bots = this.bots.filter(b => b.id !== botId);
//       if (this.stats) this.stats.totalBots = Math.max(0, this.stats.totalBots - 1);
//     });
//   }

//   logout() { this.auth.logout(); }
// }

// -----------------------------NEW SEPERATE COMPOENT---------------------------------------------------------

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, RouterLink } from '@angular/router';
// import { MatIconModule } from '@angular/material/icon';
// import { MatButtonModule } from '@angular/material/button';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import { MatRippleModule } from '@angular/material/core';

// import { AuthService } from '../../services/auth.service';
// import { BotService } from '../../services/bot.service';
// import { DashboardService } from '../../services/dashboard.service';
// import { DashboardStats, Bot } from '../../models/models';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [
//     CommonModule, 
//     RouterLink, 
//     MatIconModule, 
//     MatButtonModule, 
//     MatProgressSpinnerModule, 
//     MatRippleModule
//   ],
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css']
// })
// export class DashboardComponent implements OnInit {
//   stats: DashboardStats | null = null;
//   bots: Bot[] = [];
//   loading = true;

//   // Computed properties
//   get currentUser() { return this.auth.currentUser(); }
//   get userInitial() { return this.currentUser?.name?.charAt(0).toUpperCase() ?? '?'; }

//   constructor(
//     private auth: AuthService,
//     private botService: BotService,
//     private dashboardService: DashboardService,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.loadDashboardData();
//   }

//   private loadDashboardData() {
//     this.dashboardService.getStats().subscribe({
//       next: (stats) => { 
//         this.stats = stats; 
//         this.loading = false; 
//       }
//     });

//     this.botService.getBots().subscribe({
//       next: (bots) => this.bots = bots,
//       error: () => this.loading = false
//     });
//   }

//   openChat(botId: string) {
//     this.router.navigate(['/chat', botId]);
//   }

//   deleteBot(event: Event, botId: string) {
//     event.stopPropagation();
//     if (!confirm('Delete this bot? This cannot be undone.')) return;
    
//     this.botService.deleteBot(botId).subscribe(() => {
//       this.bots = this.bots.filter(b => b.id !== botId);
//       if (this.stats) {
//         this.stats.totalBots = Math.max(0, this.stats.totalBots - 1);
//       }
//     });
//   }

//   logout() { 
//     this.auth.logout(); 
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from '../../services/auth.service';
import { BotService } from '../../services/bot.service';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardStats, Bot } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  bots: Bot[] = [];
  loading = true;

  get currentUser() { return this.auth.currentUser(); }
  get userInitial() { return this.currentUser?.name?.charAt(0).toUpperCase() ?? '?'; }

  constructor(
    private auth: AuthService,
    private botService: BotService,
    private dashboardService: DashboardService,
    private router: Router
  ) {}

  ngOnInit() {
    this.dashboardService.getStats().subscribe(s => { this.stats = s; this.loading = false; });
    this.botService.getBots().subscribe(b => { this.bots = b; });
  }

  openChat(botId: string) { this.router.navigate(['/chat', botId]); }
  editBot(e: Event, id: string) { e.stopPropagation(); this.router.navigate(['/bots/edit', id]); }
  viewBot(e: Event, id: string) { e.stopPropagation(); this.router.navigate(['/bots/view', id]); }
  deleteBot(e: Event, id: string) {
    e.stopPropagation();
    if (confirm('Delete this bot?')) {
      this.botService.deleteBot(id).subscribe(() => this.bots = this.bots.filter(b => b.id !== id));
    }
  }
  logout() { this.auth.logout(); }
}