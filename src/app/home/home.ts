import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';
import { IgxToastComponent } from '@infragistics/igniteui-angular/toast';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxIconComponent, IgxToastComponent],
})
export class Home {}
