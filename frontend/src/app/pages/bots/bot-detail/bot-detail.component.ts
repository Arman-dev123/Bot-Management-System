

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { MatIconModule } from '@angular/material/icon';

import { BotService } from '../../../services/bot.service';
import { Bot } from '../../../models/models';

@Component({
  selector: 'app-bot-detail',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    MatIconModule
  ],

  templateUrl: './bot-detail.component.html',
  styleUrls: ['./bot-detail.component.css']
})

export class BotDetailComponent implements OnInit {

  bot?: Bot;

  constructor(
    private route: ActivatedRoute,
    private botService: BotService
  ) {}

  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.botService
        .getBot(id)
        .subscribe({

          next: (bot) => {

            this.bot = bot;

          },

          error: (error) => {

            console.error(
              'Failed to load bot:',
              error
            );

          }

        });

    }

  }

}