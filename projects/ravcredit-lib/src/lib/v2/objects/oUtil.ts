import {MatSnackBarConfig} from '@angular/material/snack-bar';

export interface iSnackBarMessage {
  message: string,
  action: string,
  config: MatSnackBarConfig
}
