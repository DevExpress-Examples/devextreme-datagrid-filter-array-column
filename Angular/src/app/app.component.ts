import { Component } from '@angular/core';
import { DxTabPanelModule } from 'devextreme-angular';
import { DataGridLocalComponent } from './components/data-grid-local/data-grid-local.component';
import { DataGridRemoteComponent } from './components/data-grid-remote/data-grid-remote.component';

@Component({
  selector: 'app-root',
  imports: [DxTabPanelModule, DataGridLocalComponent, DataGridRemoteComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
