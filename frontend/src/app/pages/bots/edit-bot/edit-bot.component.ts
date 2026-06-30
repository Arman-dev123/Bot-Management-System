import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ReactiveFormsModule,
  FormBuilder,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { BotService } from '../../../services/bot.service';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-edit-bot',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatFormFieldModule
  ],

  templateUrl: './edit-bot.component.html',
  styleUrls: ['./edit-bot.component.css']
})

export class EditBotComponent implements OnInit {

  botId = '';

  form = this.fb.group({

    botName: [
      '',
      [
        Validators.required,
        Validators.minLength(3)
      ]
    ],

    projectId: [
      '',
      [
        Validators.required
      ]
    ],

    languageCode: ['en']

  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private botService: BotService
  ) {}

  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.botId = id;

      this.loadBot();

    }

  }

  loadBot(): void {

    this.botService
      .getBot(this.botId)
      .subscribe({

        next: (bot) => {

          this.form.patchValue({

            botName: bot.botName,
            projectId: bot.projectId,
            languageCode: bot.languageCode

          });

        },

        error: (error) => {

          console.error(
            'Failed to load bot:',
            error
          );

        }

      });

  }

  submit(): void {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    this.botService
      .updateBot(
        this.botId,
        this.form.value as any
      )
      .subscribe({

        next: () => {

          alert(
            'Bot updated successfully'
          );

          this.router.navigate([
            '/dashboard'
          ]);

        },

        error: (error) => {

          console.error(
            'Update failed:',
            error
          );

          alert(
            'Failed to update bot'
          );

        }

      });

  }

}