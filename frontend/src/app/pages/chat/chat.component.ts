import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subscription } from 'rxjs';
import { ChatSignalRService, ConnectionState } from '../../services/chat-signalr.service';
import { BotService } from '../../services/bot.service';
import { AuthService } from '../../services/auth.service';
import { ChatMessage, Bot } from '../../models/models';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    MatIconModule, MatButtonModule, MatProgressSpinnerModule
  ],
  template: `
    <div class="chat-layout">
      <!-- Bot sidebar -->
      <aside class="bot-sidebar">
        <div class="sidebar-logo">
          <mat-icon>smart_toy</mat-icon>
          <span>BotPlatform</span>
        </div>
        <div class="sidebar-section-label">Navigation</div>
        <a routerLink="/dashboard" class="sidebar-nav-item">
          <mat-icon>dashboard</mat-icon> Dashboard
        </a>
        <a routerLink="/bots/create" class="sidebar-nav-item">
          <mat-icon>add_circle</mat-icon> Create Bot
        </a>

        <div class="sidebar-section-label" style="margin-top:16px">My Bots</div>
        @for (bot of allBots; track bot.id) {
          <div class="sidebar-nav-item"
               [class.active]="bot.id === currentBotId"
               (click)="switchBot(bot.id)">
            <mat-icon>smart_toy</mat-icon>
            <span>{{ bot.botName }}</span>
          </div>
        }
      </aside>

      <!-- Chat main area -->
      <main class="chat-main">
        <!-- Chat header -->
        <header class="chat-header">
          <div class="chat-bot-info">
            <div class="chat-bot-avatar"><mat-icon>smart_toy</mat-icon></div>
            <div>
              <h2>{{ currentBot?.botName ?? 'Loading...' }}</h2>
              <div class="connection-status" [class]="connectionState()">
                <span class="status-dot"></span>
                {{ connectionLabel }}
              </div>
            </div>
          </div>
          <div class="header-actions">
            @if (connectionState() === 'disconnected') {
              <button mat-stroked-button (click)="reconnect()">
                <mat-icon>refresh</mat-icon> Reconnect
              </button>
            }
          </div>
        </header>

        <!-- Messages area -->
        <div class="messages-area" #messagesContainer>
          @if (isConnecting) {
            <div class="messages-loading">
              <mat-spinner diameter="32"></mat-spinner>
              <p>Connecting to bot...</p>
            </div>
          } @else if (messages.length === 0) {
            <div class="empty-chat">
              <div class="empty-icon"><mat-icon>chat_bubble_outline</mat-icon></div>
              <h3>Start a conversation</h3>
              <p>Type a message below to begin chatting with {{ currentBot?.botName }}</p>
            </div>
          } @else {
            @for (msg of messages; track $index) {
              <div class="message-row" [class.user-row]="msg.sender === 'user'">
                @if (msg.sender === 'bot') {
                  <div class="avatar bot-avatar"><mat-icon>smart_toy</mat-icon></div>
                }
                <div class="message-bubble" [class.user-bubble]="msg.sender === 'user'" [class.bot-bubble]="msg.sender === 'bot'">
                  <div class="bubble-text">{{ msg.message }}</div>
                  <div class="bubble-time">{{ formatTime(msg.timestamp) }}</div>
                </div>
                @if (msg.sender === 'user') {
                  <div class="avatar user-avatar">{{ userInitial }}</div>
                }
              </div>
            }

            @if (isTyping()) {
              <div class="message-row">
                <div class="avatar bot-avatar"><mat-icon>smart_toy</mat-icon></div>
                <div class="typing-bubble">
                  <span class="dot"></span><span class="dot"></span><span class="dot"></span>
                </div>
              </div>
            }
          }
        </div>

        <!-- Error toast -->
        @if (errorMsg) {
          <div class="error-toast">
            <mat-icon>error_outline</mat-icon>
            {{ errorMsg }}
            <button mat-icon-button (click)="errorMsg = ''"><mat-icon>close</mat-icon></button>
          </div>
        }

        <!-- Input area -->
        <div class="chat-input-area">
          <div class="input-wrapper">
            <textarea
              [(ngModel)]="inputText"
              placeholder="Message {{ currentBot?.botName ?? 'the bot' }}..."
              [disabled]="!canSend"
              (keydown.enter)="onEnterKey($event)"
              rows="1"
              class="chat-input"
              #chatInput>
            </textarea>
            <button mat-fab class="send-btn"
                    [disabled]="!canSend || !inputText.trim()"
                    (click)="sendMessage()">
              <mat-icon>send</mat-icon>
            </button>
          </div>
          <p class="input-hint">Press Enter to send · Shift+Enter for new line</p>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .chat-layout { display: flex; height: 100vh; background: #0d1117; overflow: hidden; }

    /* Sidebar */
    .bot-sidebar {
      width: 240px; background: #0f0f23;
      border-right: 1px solid rgba(255,255,255,0.08);
      display: flex; flex-direction: column; padding: 24px 0; flex-shrink: 0; overflow-y: auto;
    }
    .sidebar-logo {
      display: flex; align-items: center; gap: 10px; padding: 0 16px 24px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      color: white; font-size: 15px; font-weight: 700;
    }
    .sidebar-logo mat-icon { color: #8b5cf6; font-size: 24px; width: 24px; height: 24px; }
    .sidebar-section-label {
      font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.3);
      text-transform: uppercase; letter-spacing: 1px;
      padding: 16px 16px 6px;
    }
    .sidebar-nav-item {
      display: flex; align-items: center; gap: 8px; padding: 9px 16px;
      color: rgba(255,255,255,0.5); text-decoration: none; font-size: 13px;
      cursor: pointer; transition: all 0.15s; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .sidebar-nav-item:hover, .sidebar-nav-item.active {
      color: white; background: rgba(139,92,246,0.15);
    }
    .sidebar-nav-item mat-icon { font-size: 18px; width: 18px; height: 18px; flex-shrink: 0; }

    /* Chat main */
    .chat-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

    .chat-header {
      padding: 16px 24px; border-bottom: 1px solid rgba(255,255,255,0.08);
      display: flex; align-items: center; justify-content: space-between;
      background: rgba(255,255,255,0.02); flex-shrink: 0;
    }
    .chat-bot-info { display: flex; align-items: center; gap: 12px; }
    .chat-bot-avatar {
      width: 40px; height: 40px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
    }
    .chat-bot-avatar mat-icon { color: white; font-size: 22px; width: 22px; height: 22px; }
    .chat-header h2 { color: white; font-size: 16px; font-weight: 600; margin: 0 0 2px; }
    .connection-status { display: flex; align-items: center; gap: 5px; font-size: 12px; }
    .status-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
    .connection-status.connected { color: #10b981; }
    .connection-status.connected .status-dot { background: #10b981; }
    .connection-status.connecting, .connection-status.reconnecting { color: #f59e0b; }
    .connection-status.connecting .status-dot, .connection-status.reconnecting .status-dot { background: #f59e0b; }
    .connection-status.disconnected { color: #ef4444; }
    .connection-status.disconnected .status-dot { background: #ef4444; }

    /* Messages */
    .messages-area { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
    .messages-loading { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; gap: 16px; }
    .messages-loading p { color: rgba(255,255,255,0.4); font-size: 14px; }
    .empty-chat { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
    .empty-icon {
      width: 64px; height: 64px; border-radius: 50%;
      background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;
    }
    .empty-icon mat-icon { font-size: 32px; width: 32px; height: 32px; color: rgba(255,255,255,0.2); }
    .empty-chat h3 { color: white; font-size: 18px; margin: 0 0 8px; }
    .empty-chat p { color: rgba(255,255,255,0.4); font-size: 14px; max-width: 300px; }

    .message-row { display: flex; align-items: flex-end; gap: 10px; }
    .user-row { flex-direction: row-reverse; }
    .avatar {
      width: 32px; height: 32px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700; flex-shrink: 0;
    }
    .bot-avatar { background: linear-gradient(135deg, #6366f1, #8b5cf6); }
    .bot-avatar mat-icon { color: white; font-size: 18px; width: 18px; height: 18px; }
    .user-avatar { background: linear-gradient(135deg, #10b981, #059669); color: white; }

    .message-bubble { max-width: 65%; border-radius: 16px; padding: 12px 16px; }
    .bot-bubble { background: rgba(255,255,255,0.07); border-radius: 4px 16px 16px 16px; }
    .user-bubble { background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 16px 4px 16px 16px; }
    .bubble-text { color: white; font-size: 14px; line-height: 1.5; word-wrap: break-word; white-space: pre-wrap; }
    .bubble-time { color: rgba(255,255,255,0.35); font-size: 11px; margin-top: 4px; text-align: right; }

    .typing-bubble {
      background: rgba(255,255,255,0.07); border-radius: 4px 16px 16px 16px;
      padding: 14px 18px; display: flex; gap: 4px; align-items: center;
    }
    .dot {
      width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.5);
      animation: bounce 1.4s infinite ease-in-out;
    }
    .dot:nth-child(1) { animation-delay: -0.32s; }
    .dot:nth-child(2) { animation-delay: -0.16s; }
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
      40% { transform: scale(1); opacity: 1; }
    }

    .error-toast {
      margin: 0 24px 8px; background: rgba(239,68,68,0.15);
      border: 1px solid rgba(239,68,68,0.4); color: #fca5a5;
      padding: 10px 16px; border-radius: 8px; font-size: 13px;
      display: flex; align-items: center; gap: 8px;
    }
    .error-toast mat-icon { font-size: 18px; width: 18px; height: 18px; }
    .error-toast button { margin-left: auto; }

    /* Input */
    .chat-input-area {
      padding: 16px 24px 12px; border-top: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.02); flex-shrink: 0;
    }
    .input-wrapper { display: flex; gap: 12px; align-items: flex-end; }
    .chat-input {
      flex: 1; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px; padding: 12px 16px; color: white; font-size: 14px;
      resize: none; outline: none; font-family: inherit; line-height: 1.5;
      max-height: 120px; overflow-y: auto; transition: border-color 0.2s;
    }
    .chat-input:focus { border-color: rgba(139,92,246,0.5); }
    .chat-input::placeholder { color: rgba(255,255,255,0.3); }
    .chat-input:disabled { opacity: 0.4; cursor: not-allowed; }
    .send-btn {
      width: 44px !important; height: 44px !important;
      background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
      flex-shrink: 0;
    }
    .send-btn:disabled { opacity: 0.4; }
    .send-btn mat-icon { color: white !important; }
    .input-hint { color: rgba(255,255,255,0.25); font-size: 11px; margin: 6px 0 0; text-align: center; }
  `]
})
export class ChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  messages: ChatMessage[] = [];
  inputText = '';
  errorMsg = '';
  isConnecting = true;
  currentBot: Bot | null = null;
  currentBotId = '';
  allBots: Bot[] = [];
  private subscriptions: Subscription[] = [];
  private shouldScrollToBottom = false;

  get connectionState() { return this.chatService.connectionState; }
  get isTyping() { return this.chatService.isTyping; }
  get userInitial() { return this.auth.currentUser()?.name?.charAt(0).toUpperCase() ?? 'U'; }

  get connectionLabel() {
    const state = this.connectionState();
    const labels: Record<ConnectionState, string> = {
      connected: 'Connected',
      connecting: 'Connecting...',
      reconnecting: 'Reconnecting...',
      disconnected: 'Disconnected'
    };
    return labels[state];
  }

  get canSend() {
    return this.connectionState() === 'connected' && !this.isConnecting;
  }

  constructor(
    private route: ActivatedRoute,
    private chatService: ChatSignalRService,
    private botService: BotService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.botService.getBots().subscribe(bots => this.allBots = bots);

    this.subscriptions.push(
      this.route.params.subscribe(params => {
        this.currentBotId = params['botId'];
        this.loadBot(this.currentBotId);
      }),
      this.chatService.messages$.subscribe(msgs => {
        this.messages = msgs;
        this.shouldScrollToBottom = true;
      }),
      this.chatService.error$.subscribe(err => {
        if (err) { this.errorMsg = err; this.chatService.error$.next(null); }
      })
    );
  }

  ngAfterViewChecked() {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
    this.chatService.disconnectBot();
  }

  private async loadBot(botId: string) {
    this.isConnecting = true;
    this.currentBot = null;

    this.botService.getBot(botId).subscribe(bot => this.currentBot = bot);

    try {
      await this.chatService.connect();
      await this.chatService.connectBot(botId);
    } catch (err) {
      this.errorMsg = 'Failed to connect to bot. Check your connection.';
    } finally {
      this.isConnecting = false;
    }
  }

  async switchBot(botId: string) {
    if (botId === this.currentBotId) return;
    await this.chatService.disconnectBot();
    this.currentBotId = botId;
    this.messages = [];
    await this.loadBot(botId);
  }

  async sendMessage() {
    const text = this.inputText.trim();
    if (!text || !this.canSend) return;
    this.inputText = '';
    try {
      await this.chatService.sendMessage(text);
    } catch {
      this.errorMsg = 'Failed to send message.';
    }
  }

 onEnterKey(event: Event) {
  const keyboardEvent = event as KeyboardEvent;

  if (!keyboardEvent.shiftKey) {
    keyboardEvent.preventDefault();
    this.sendMessage();
  }
}
  async reconnect() {
    this.isConnecting = true;
    try {
      await this.chatService.connect();
      await this.chatService.connectBot(this.currentBotId);
    } catch {
      this.errorMsg = 'Reconnect failed.';
    } finally {
      this.isConnecting = false;
    }
  }

  formatTime(timestamp: string | Date): string {
    const d = new Date(timestamp);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  private scrollToBottom() {
    try {
      const el = this.messagesContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    } catch {}
  }
}
