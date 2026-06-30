import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bot, CreateBotRequest } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BotService {
  private readonly url = `${environment.apiUrl}/bots`;

  constructor(private http: HttpClient) {}

  getBots(): Observable<Bot[]> {
    return this.http.get<Bot[]>(this.url);
  }

  getBot(id: string): Observable<Bot> {
    return this.http.get<Bot>(`${this.url}/${id}`);
  }

  createBot(data: CreateBotRequest, credentialFile: File): Observable<Bot> {
    const form = new FormData();
    form.append('botName', data.botName);
    form.append('projectId', data.projectId);
    form.append('languageCode', data.languageCode);
    form.append('credentialFile', credentialFile);
    return this.http.post<Bot>(`${this.url}/create`, form);
  }

  updateBot(id: string, data: Partial<CreateBotRequest>): Observable<Bot> {
    return this.http.put<Bot>(`${this.url}/${id}`, data);
  }

  deleteBot(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
