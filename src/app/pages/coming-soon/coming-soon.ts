import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Header } from '../../shared/header/header';

/** Placeholder for projects whose live test and repository are not public yet. */
@Component({
  selector: 'app-coming-soon',
  imports: [RouterLink, TranslatePipe, Header],
  templateUrl: './coming-soon.html',
  styleUrl: './coming-soon.scss',
})
export class ComingSoon {}
